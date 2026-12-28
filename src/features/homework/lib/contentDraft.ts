import type { ContentDto, ContentType, GapFillingPageDto, McPageDto, VocabItemDto } from '@/shared/types'
import { checkGapText, type GapError } from './gapSyntax'

/**
 * Tahrirlagich holati. Har elementda `key` — React ro'yxati uchun; `id` esa
 * serverniki va o'zgarmasdan qaytariladi (o'quvchi natijalari shu id'ga bog'langan).
 *
 * Variantlar ham `key` bilan: to'g'ri javob kalit orqali belgilanadi, `answerIndex`
 * faqat yuborishdan oldin hisoblanadi — variant o'chirilsa yoki surilsa adashmaydi.
 */

let seq = 0
export const newKey = () => `k${++seq}`

export type VocabWordDraft = Omit<VocabItemDto, 'id'> & { id: string | null; key: string }
export interface McOptionDraft {
    key: string
    text: string
}
export interface McQuestionDraft {
    key: string
    id: string | null
    question: string
    options: McOptionDraft[]
    correctKey: string
}
export interface McPageDraft {
    key: string
    id: string | null
    passage: string
    imageUrl: string
    audioKey: string
    questions: McQuestionDraft[]
}
export interface GapPageDraft {
    key: string
    id: string | null
    imageUrl: string
    text: string
    showWordBank: boolean
    extraWords: string
}

export type ContentDraft =
    | { key: string; type: 'VOCAB_PACK'; id: string | null; withImage: boolean; items: VocabWordDraft[] }
    | { key: string; type: 'MULTIPLE_CHOICE'; id: string | null; pages: McPageDraft[] }
    | { key: string; type: 'GAP_FILLING'; id: string | null; pages: GapPageDraft[] }

export function emptyWord(): VocabWordDraft {
    return {
        key: newKey(), id: null, word: '', translationUz: '', translationRu: '', translationEn: '',
        acceptedAlternative: '', transcript: '', imageUrl: '',
    }
}

export function emptyQuestion(): McQuestionDraft {
    const options = [{ key: newKey(), text: '' }, { key: newKey(), text: '' }]
    return { key: newKey(), id: null, question: '', options, correctKey: options[0].key }
}

export function emptyMcPage(): McPageDraft {
    return { key: newKey(), id: null, passage: '', imageUrl: '', audioKey: '', questions: [emptyQuestion()] }
}

export function emptyGapPage(text = ''): GapPageDraft {
    return { key: newKey(), id: null, imageUrl: '', text, showWordBank: false, extraWords: '' }
}

export function emptyContent(type: ContentType): ContentDraft {
    if (type === 'VOCAB_PACK') return { key: newKey(), type, id: null, withImage: false, items: [emptyWord()] }
    if (type === 'MULTIPLE_CHOICE') return { key: newKey(), type, id: null, pages: [emptyMcPage()] }
    return { key: newKey(), type, id: null, pages: [emptyGapPage()] }
}

export function fromDto(content: ContentDto): ContentDraft {
    const key = content.id ?? newKey()
    if (content.type === 'VOCAB_PACK') {
        return {
            key, type: content.type, id: content.id, withImage: content.withImage,
            items: content.items.map((i) => ({
                key: i.id ?? newKey(), id: i.id, word: i.word,
                translationUz: i.translationUz ?? '', translationRu: i.translationRu ?? '',
                translationEn: i.translationEn ?? '', acceptedAlternative: i.acceptedAlternative ?? '',
                transcript: i.transcript ?? '', imageUrl: i.imageUrl ?? '',
            })),
        }
    }
    if (content.type === 'MULTIPLE_CHOICE') {
        return {
            key, type: content.type, id: content.id,
            pages: content.pages.map((p) => ({
                key: p.id ?? newKey(), id: p.id, passage: p.passage ?? '', imageUrl: p.imageUrl ?? '',
                audioKey: p.audioKey ?? '',
                questions: p.questions.map((q) => {
                    const options = q.options.map((text) => ({ key: newKey(), text }))
                    return {
                        key: q.id ?? newKey(), id: q.id, question: q.question, options,
                        correctKey: (options[q.answerIndex] ?? options[0])?.key ?? '',
                    }
                }),
            })),
        }
    }
    return {
        key, type: content.type, id: content.id,
        pages: content.pages.map((p) => ({
            key: p.id ?? newKey(), id: p.id, imageUrl: p.imageUrl ?? '', text: p.text,
            showWordBank: p.showWordBank, extraWords: p.extraWords.join(', '),
        })),
    }
}

const orNull = (v: string) => (v.trim() ? v.trim() : null)

export function toDto(draft: ContentDraft): ContentDto {
    if (draft.type === 'VOCAB_PACK') {
        const items: VocabItemDto[] = draft.items.map((i) => ({
            id: i.id, word: i.word.trim(), translationUz: orNull(i.translationUz ?? ''),
            translationRu: orNull(i.translationRu ?? ''), translationEn: orNull(i.translationEn ?? ''),
            acceptedAlternative: orNull(i.acceptedAlternative ?? ''), transcript: orNull(i.transcript ?? ''),
            imageUrl: orNull(i.imageUrl ?? ''),
        }))
        return { type: draft.type, id: draft.id, withImage: draft.withImage, items }
    }
    if (draft.type === 'MULTIPLE_CHOICE') {
        const pages: McPageDto[] = draft.pages.map((p) => ({
            id: p.id, passage: orNull(p.passage), imageUrl: orNull(p.imageUrl), audioKey: orNull(p.audioKey),
            questions: p.questions.map((q) => ({
                id: q.id, question: q.question.trim(), options: q.options.map((o) => o.text.trim()),
                answerIndex: Math.max(0, q.options.findIndex((o) => o.key === q.correctKey)),
            })),
        }))
        return { type: draft.type, id: draft.id, pages }
    }
    const pages: GapFillingPageDto[] = draft.pages.map((p) => ({
        id: p.id, imageUrl: orNull(p.imageUrl), text: p.text.trim(), showWordBank: p.showWordBank,
        extraWords: p.extraWords.split(',').map((w) => w.trim()).filter(Boolean),
    }))
    return { type: draft.type, id: draft.id, pages }
}

/** Xato qaysi elementga tegishli: shu kalit yonida qizil yozuv chiqadi. */
export type DraftError =
    | { at: string; code: 'wordRequired' | 'imageRequired' | 'questionRequired' | 'optionRequired' | 'optionsMin' | 'emptyList' }
    | { at: string; code: 'gap'; gap: GapError }

export function validateDraft(draft: ContentDraft): DraftError[] {
    const errors: DraftError[] = []
    if (draft.type === 'VOCAB_PACK') {
        if (draft.items.length === 0) errors.push({ at: draft.key, code: 'emptyList' })
        for (const i of draft.items) {
            if (!i.word.trim()) errors.push({ at: i.key, code: 'wordRequired' })
            if (draft.withImage && !(i.imageUrl ?? '').trim()) errors.push({ at: i.key, code: 'imageRequired' })
        }
    } else if (draft.type === 'MULTIPLE_CHOICE') {
        if (draft.pages.length === 0) errors.push({ at: draft.key, code: 'emptyList' })
        for (const p of draft.pages) {
            if (p.questions.length === 0) errors.push({ at: p.key, code: 'emptyList' })
            for (const q of p.questions) {
                if (!q.question.trim()) errors.push({ at: q.key, code: 'questionRequired' })
                if (q.options.length < 2) errors.push({ at: q.key, code: 'optionsMin' })
                if (q.options.some((o) => !o.text.trim())) errors.push({ at: q.key, code: 'optionRequired' })
            }
        }
    } else {
        if (draft.pages.length === 0) errors.push({ at: draft.key, code: 'emptyList' })
        for (const p of draft.pages) {
            for (const gap of checkGapText(p.text).errors) errors.push({ at: p.key, code: 'gap', gap })
        }
    }
    return errors
}

/** Kartaning yig'iq yozuvi uchun sonlar. */
export function draftCounts(draft: ContentDraft): { pages: number; questions: number } {
    if (draft.type === 'VOCAB_PACK') return { pages: draft.items.length, questions: draft.items.length * (draft.withImage ? 4 : 3) }
    if (draft.type === 'MULTIPLE_CHOICE') {
        return { pages: draft.pages.length, questions: draft.pages.reduce((n, p) => n + p.questions.length, 0) }
    }
    return { pages: draft.pages.length, questions: draft.pages.reduce((n, p) => n + checkGapText(p.text).gaps.length, 0) }
}

/** Ro'yxatda elementni bir qadam yuqoriga yoki pastga surish. */
export function move<T>(list: T[], index: number, delta: -1 | 1): T[] {
    const target = index + delta
    if (target < 0 || target >= list.length) return list
    const next = [...list]
    ;[next[index], next[target]] = [next[target], next[index]]
    return next
}
