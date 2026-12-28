import { useState } from 'react'
import type { ContentType, HomeworkDto } from '@/shared/types'
import { emptyContent, fromDto, toDto, validateDraft, type ContentDraft, type DraftError } from '../lib/contentDraft'

export interface HomeworkMeta {
    title: string
    courseId: string
    levelId: string
}

interface CardState {
    draft: ContentDraft
    /** Serverdagi holat (JSON) — o'zgarish bormi, shunga solishtiriladi. Yangi bo'limda null. */
    saved: string | null
}

/** Sahifaga beriladigan bo'lim holati. */
export interface EditorCard {
    draft: ContentDraft
    isNew: boolean
    dirty: boolean
    errors: DraftError[]
}

const snapshot = (draft: ContentDraft) => JSON.stringify(toDto(draft))
const cardOf = (draft: ContentDraft, isSaved: boolean): CardState => ({ draft, saved: isSaved ? snapshot(draft) : null })

/**
 * Tahrirlagich holati: sarlavha qismi va bo'lim kartalari.
 *
 * Bu forma qoralamasi, server ma'lumoti emas: serverdan kelgan vazifa bir marta
 * qoralamaga aylantiriladi, bo'lim saqlangach esa o'sha bo'lim javobdan qayta olinadi
 * (boshqa kartalardagi saqlanmagan yozuvlar yo'qolmasin).
 */
export function useHomeworkEditor(initial: HomeworkDto | null, defaults?: { courseId: string; levelId: string }) {
    const [loadedId, setLoadedId] = useState<string | null>(null)
    const [meta, setMeta] = useState<HomeworkMeta>(() => ({ title: '', courseId: defaults?.courseId ?? '', levelId: defaults?.levelId ?? '' }))
    const [savedMeta, setSavedMeta] = useState<string>('')
    const [cards, setCards] = useState<CardState[]>([])
    const [openKey, setOpenKey] = useState<string | null>(null)

    // Server vazifasi kelganda (yoki boshqa vazifa ochilganda) qoralamani bir marta to'ldiramiz.
    if (initial && initial.id !== loadedId) {
        const nextMeta = { title: initial.title, courseId: initial.courseId, levelId: initial.levelId }
        setLoadedId(initial.id)
        setMeta(nextMeta)
        setSavedMeta(JSON.stringify(nextMeta))
        setCards(initial.contents.map((c) => cardOf(fromDto(c), true)))
        setOpenKey(null)
    }

    function updateDraft(key: string, next: ContentDraft) {
        setCards((list) => list.map((c) => (c.draft.key === key ? { ...c, draft: next } : c)))
    }

    function addContent(type: ContentType) {
        const draft = emptyContent(type)
        setCards((list) => [...list, cardOf(draft, false)])
        setOpenKey(draft.key)
    }

    function dropCard(key: string) {
        setCards((list) => list.filter((c) => c.draft.key !== key))
    }

    /** Bo'lim saqlangach: javobdagi shu bo'limni qoralamaga qo'yamiz (yangisi — oxirgi bo'lim). */
    function applySaved(key: string, homework: HomeworkDto) {
        setCards((list) => {
            const index = list.findIndex((c) => c.draft.key === key)
            if (index === -1) return list
            const old = list[index].draft
            const fresh = old.id
                ? homework.contents.find((c) => c.id === old.id)
                : homework.contents[homework.contents.length - 1]
            if (!fresh) return list
            const draft = { ...fromDto(fresh), key }
            return list.map((c, i) => (i === index ? cardOf(draft, true) : c))
        })
    }

    function markMetaSaved() {
        setSavedMeta(JSON.stringify(meta))
    }

    const isDirty = (card: CardState) => card.saved === null || card.saved !== snapshot(card.draft)

    return {
        meta,
        setMeta,
        metaDirty: JSON.stringify(meta) !== savedMeta,
        markMetaSaved,
        cards: cards.map((c): EditorCard => ({ draft: c.draft, isNew: c.saved === null, dirty: isDirty(c), errors: validateDraft(c.draft) })),
        openKey,
        setOpenKey,
        updateDraft,
        addContent,
        dropCard,
        applySaved,
        allDrafts: () => cards.map((c) => c.draft),
    }
}
