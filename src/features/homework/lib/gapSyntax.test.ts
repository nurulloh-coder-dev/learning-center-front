import { describe, expect, it } from 'vitest'
import { checkGapText, splitPages, splitStudentText } from './gapSyntax'

describe('checkGapText', () => {
    it('numbers typed and choice gaps together in reading order', () => {
        const { gaps, errors } = checkGapText('I [?go*|jump|scare?] home and [!then!] we [?eat|ate*|eaten?].')
        expect(errors).toEqual([])
        expect(gaps.map((g) => g.kind)).toEqual(['CHOICE', 'TEXT', 'CHOICE'])
        expect(gaps[0]).toMatchObject({ answer: 'go', options: ['go', 'jump', 'scare'] })
        expect(gaps[1].answer).toBe('then')
        expect(gaps[2].answer).toBe('ate')
    })

    it.each([
        ['No gaps here.', 'noGaps'],
        ['Go [!home', 'unclosed'],
        ['Go [!!] now', 'empty'],
        ['Go [?home*?]', 'choiceOptions'],
        ['Go [?home|away?]', 'choiceStar'],
        ['Go [?home*|away*?]', 'choiceStar'],
    ])('reports %s as %s', (text, code) => {
        expect(checkGapText(text).errors.map((e) => e.code)).toContain(code)
    })
})

describe('splitStudentText', () => {
    it('splits lines and placeholders', () => {
        expect(splitStudentText('A {0} b\n{1}.')).toEqual([
            [{ kind: 'text', value: 'A ' }, { kind: 'gap', index: 0 }, { kind: 'text', value: ' b' }],
            [{ kind: 'gap', index: 1 }, { kind: 'text', value: '.' }],
        ])
    })
})

describe('splitPages', () => {
    it('starts a new page on a line with only ---', () => {
        expect(splitPages('one [!a!]\n---\ntwo [!b!]\n  ---  \n')).toEqual(['one [!a!]', 'two [!b!]'])
    })
})
