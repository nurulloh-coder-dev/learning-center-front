import { describe, expect, it } from 'vitest'
import { graphemes, matchesWord, normalize } from './normalize'

describe('normalize', () => {
    it('trims, collapses spaces and lowercases like the backend', () => {
        expect(normalize('  Der   Hund ')).toBe('der hund')
    })

    it('accepts the word or its alternative', () => {
        expect(matchesWord('der hund', 'Der Hund')).toBe(true)
        expect(matchesWord('Strasse', 'Straße', 'Strasse')).toBe(true)
        expect(matchesWord('', 'a')).toBe(false)
        expect(matchesWord('Katze', 'Hund')).toBe(false)
    })
})

describe('graphemes', () => {
    it('counts characters as the user sees them', () => {
        expect(graphemes('狗')).toHaveLength(1)
        expect(graphemes('Straße')).toHaveLength(6)
    })
})
