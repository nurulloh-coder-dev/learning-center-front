import { describe, expect, it } from 'vitest'
import { emptyGapPage, emptyMcPage } from './contentDraft'
import { toChoicePage, toGapPage } from './previewView'

describe('toGapPage', () => {
    it('replaces gaps with numbered slots like the backend', () => {
        const page = { ...emptyGapPage('I [?go*|went?] home [!then!].'), showWordBank: true, extraWords: 'apple, ' }
        const view = toGapPage(page)
        expect(view.text).toBe('I {0} home {1}.')
        expect(view.gaps).toEqual([
            { index: 0, type: 'CHOICE', options: ['go', 'went'] },
            { index: 1, type: 'TEXT', options: null },
        ])
        expect(view.wordBank).toEqual(['apple', 'then'])
    })

    it('has no word bank when it is turned off', () => {
        expect(toGapPage(emptyGapPage('a [!b!]')).wordBank).toBeNull()
    })
})

describe('toChoicePage', () => {
    it('keeps option order and uses draft keys as ids', () => {
        const page = emptyMcPage()
        page.questions[0] = { ...page.questions[0], question: 'Q?', options: [{ key: 'a', text: 'Yes' }, { key: 'b', text: 'No' }] }
        const view = toChoicePage(page)
        expect(view.questions[0]).toEqual({ id: page.questions[0].key, question: 'Q?', options: ['Yes', 'No'] })
        expect(view.passage).toBeNull()
    })
})
