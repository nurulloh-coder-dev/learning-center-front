import { describe, expect, it } from 'vitest'
import { addGap, choiceOrder, fromMarkup, gapAt, rangeAt, remap, segments, toMarkup } from './gapComposer'

describe('gapComposer', () => {
    it('round-trips markup through the plain-text model', () => {
        const text = 'I [?go|went*|gone?] home and [!then!] we eat.'
        const model = fromMarkup(text)
        expect(model.plain).toBe('I went home and then we eat.')
        expect(model.gaps.map((g) => model.plain.slice(g.start, g.end))).toEqual(['went', 'then'])
        expect(model.gaps[0]).toMatchObject({ kind: 'CHOICE', wrong: ['go', 'gone'], order: 1 })
        expect(toMarkup(model)).toBe(text)
    })

    it('turns a clicked word into a gap', () => {
        const model = fromMarkup('We eat apples.')
        const word = segments(model).find((s) => s.kind === 'word' && s.value === 'apples')
        if (word?.kind !== 'word') throw new Error('no word')
        expect(toMarkup(addGap(model, word.start, word.end, 'TEXT'))).toBe('We eat [!apples!].')
    })

    it('does not put a gap over another gap', () => {
        const model = fromMarkup('a [!b!] c')
        expect(addGap(model, 2, 3, 'CHOICE').gaps).toHaveLength(1)
    })

    it('keeps gaps on their words when the text is edited', () => {
        const model = fromMarkup('the cat and the [!dog!] and the [!cat!]')
        const { model: next, dropped } = remap(model, 'Look: the cat and the dog and the cat!')
        expect(dropped).toBe(0)
        expect(toMarkup(next)).toBe('Look: the cat and the [!dog!] and the [!cat!]!')
    })

    it('drops a gap whose word was deleted', () => {
        const { model, dropped } = remap(fromMarkup('I like [!tea!].'), 'I like coffee.')
        expect(dropped).toBe(1)
        expect(toMarkup(model)).toBe('I like coffee.')
    })

    it('places the right option stably, not always first', () => {
        expect(choiceOrder('went', ['go', 'gone'])).toBe(choiceOrder('went', ['go', 'gone']))
        const spots = new Set(['a', 'b', 'c', 'd', 'e', 'f'].map((w) => choiceOrder(w, ['x', 'y'])))
        expect(spots.size).toBeGreaterThan(1)
    })

    it('finds the word under the caret, or trims a selection', () => {
        const plain = 'I was going home.'
        expect(rangeAt(plain, 3, 3)).toEqual({ start: 2, end: 5 })
        expect(rangeAt(plain, 5, 5)).toEqual({ start: 2, end: 5 })
        expect(rangeAt(plain, 1, 6)).toEqual({ start: 2, end: 5 })
        expect(rangeAt('a   b', 2, 2)).toBeNull()
    })

    it('knows which gap the caret is in', () => {
        const model = fromMarkup('I [!was!] home')
        expect(gapAt(model, 3, 3)?.start).toBe(2)
        expect(gapAt(model, 7, 7)).toBeUndefined()
    })
})
