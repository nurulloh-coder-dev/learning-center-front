import { describe, expect, it } from 'vitest'
import type { ContentDto } from '@/shared/types'
import { fromDto, move, toDto, validateDraft } from './contentDraft'

const mc: ContentDto = {
    type: 'MULTIPLE_CHOICE',
    id: 'c_2',
    pages: [{ id: 'mp_1', passage: null, imageUrl: null, audioKey: null,
        questions: [{ id: 'q_1', question: 'Synonym?', options: ['excited', 'furious', 'sticky'], answerIndex: 1 }] }],
}

describe('contentDraft', () => {
    it('round-trips a content and keeps every id', () => {
        expect(toDto(fromDto(mc))).toEqual(mc)
    })

    it('recomputes answerIndex after the options move or one is removed', () => {
        const draft = fromDto(mc)
        if (draft.type !== 'MULTIPLE_CHOICE') throw new Error()
        const q = draft.pages[0].questions[0]
        q.options = move(q.options, 1, -1) // furious birinchi bo'ldi
        expect((toDto(draft) as typeof mc).pages[0].questions[0].answerIndex).toBe(0)
        q.options = q.options.filter((o) => o.text !== 'excited')
        expect((toDto(draft) as typeof mc).pages[0].questions[0]).toMatchObject({ options: ['furious', 'sticky'], answerIndex: 0 })
    })

    it('requires an image on every word when images are on', () => {
        const draft = fromDto({ type: 'VOCAB_PACK', id: null, withImage: true, items: [
            { id: null, word: 'Hund', translationUz: 'it', translationRu: null, translationEn: null,
                acceptedAlternative: null, transcript: null, imageUrl: null },
        ] })
        expect(validateDraft(draft).map((e) => e.code)).toEqual(['imageRequired'])
    })

    it('reports gap syntax errors on the page', () => {
        const draft = fromDto({ type: 'GAP_FILLING', id: null, pages: [
            { id: null, imageUrl: null, text: 'Go [?a|b?]', showWordBank: false, extraWords: [] },
        ] })
        expect(validateDraft(draft)).toMatchObject([{ code: 'gap', gap: { code: 'choiceStar' } }])
    })

    it('sends extra words as a list and empty fields as null', () => {
        const dto = toDto(fromDto({ type: 'GAP_FILLING', id: 'c_3', pages: [
            { id: 'gp_1', imageUrl: '', text: ' A [!b!] ', showWordBank: true, extraWords: ['x', 'y'] },
        ] }))
        expect(dto).toEqual({ type: 'GAP_FILLING', id: 'c_3', pages: [
            { id: 'gp_1', imageUrl: null, text: 'A [!b!]', showWordBank: true, extraWords: ['x', 'y'] },
        ] })
    })
})
