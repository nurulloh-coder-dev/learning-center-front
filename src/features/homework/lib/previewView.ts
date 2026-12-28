import type { StudentChoicePage, StudentGapPage, StudentVocabWord } from '@/shared/types'
import type { ContentDraft, GapPageDraft, McPageDraft, VocabWordDraft } from './contentDraft'
import { audioUrlFor } from './audioUrls'
import { checkGapText } from './gapSyntax'

/**
 * Tahrirlagichdagi qoralamani o'quvchi oladigan ko'rinishga aylantiradi — chap tomondagi
 * jonli ko'rinish shu bilan o'quvchi bajaradigan komponentlarning O'ZINI chizadi.
 * Id o'rniga qoralama kaliti: javoblar shu kalitga bog'lanadi, saqlashdan oldin ham ishlaydi.
 */

export function toChoicePage(page: McPageDraft): StudentChoicePage {
    return {
        id: page.key,
        passage: page.passage.trim() || null,
        imageUrl: page.imageUrl.trim() || null,
        // Shu oynada yuklangan audio o'ynaydi; serverdan kelgan kalitning havolasi bu yerda yo'q.
        audioUrl: audioUrlFor(page.audioKey),
        questions: page.questions.map((q) => ({ id: q.key, question: q.question, options: q.options.map((o) => o.text) })),
    }
}

/** `[!so'z!]` va `[?a*|b?]` larni backend kabi `{0}`, `{1}` … ga almashtiradi. */
export function toGapPage(page: GapPageDraft): StudentGapPage {
    const { gaps } = checkGapText(page.text)
    let n = 0
    const text = page.text.replace(/\[([!?])(.+?)\1]/g, () => `{${n++}}`)
    const typed = gaps.filter((g) => g.kind === 'TEXT').map((g) => g.answer)
    const extra = page.extraWords.split(',').map((w) => w.trim()).filter(Boolean)
    return {
        id: page.key,
        imageUrl: page.imageUrl.trim() || null,
        text,
        gaps: gaps.slice(0, n).map((g, index) => ({ index, type: g.kind, options: g.kind === 'CHOICE' ? g.options : null })),
        // Backend bankni aralashtiradi; ko'rinishda alifbo tartibi — javob tartibi sezilmasin.
        wordBank: page.showWordBank ? [...typed, ...extra].sort((a, b) => a.localeCompare(b)) : null,
    }
}

export function toVocabWord(item: VocabWordDraft): StudentVocabWord {
    const or = (v: string | null | undefined) => (v ?? '').trim() || null
    return {
        id: item.key,
        word: item.word.trim(),
        translationUz: or(item.translationUz),
        translationRu: or(item.translationRu),
        translationEn: or(item.translationEn),
        acceptedAlternative: or(item.acceptedAlternative),
        transcript: or(item.transcript),
        imageUrl: or(item.imageUrl),
    }
}

/** Bo'limdagi bloklar kaliti — o'ngdagi har blok chapdagi bitta sahifaga mos. */
export function blockKeys(draft: ContentDraft): string[] {
    if (draft.type === 'VOCAB_PACK') return draft.items.map((i) => i.key)
    return draft.pages.map((p) => p.key)
}
