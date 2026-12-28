import { describe, expect, it } from 'vitest'
import type { StudentContent, StudentVocabWord } from '@/shared/types'
import { buildAnswers, contentKeys, unansweredCount } from './attemptPayload'
import { imageChoices, translationFor, vocabSteps } from './vocabSteps'

const word = (id: string, imageUrl: string | null = `${id}.webp`): StudentVocabWord => ({
    id, word: id, translationUz: `${id}-uz`, translationRu: null, translationEn: `${id}-en`,
    acceptedAlternative: null, transcript: null, imageUrl,
})
const words = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => word(id))

describe('vocabSteps', () => {
    it('goes exercise by exercise; matching in chunks of five', () => {
        const steps = vocabSteps(words, true)
        expect(steps.map((s) => s.exercise)).toEqual([
            ...Array(6).fill('IMAGE_CHOICE'), ...Array(6).fill('SPELLING'),
            'MATCHING', 'MATCHING', ...Array(6).fill('PRONUNCIATION'),
        ])
        expect(vocabSteps(words, false)[0].exercise).toBe('SPELLING')
    })

    it('offers the own picture and up to three others', () => {
        const choices = imageChoices(words, words[0])
        expect(choices).toHaveLength(4)
        expect(choices.map((c) => c.id)).toContain('a')
    })

    it('picks the translation in the student language with a fallback', () => {
        expect(translationFor(words[0], 'en')).toBe('a-en')
        expect(translationFor(words[0], 'ru')).toBe('a-uz')
    })
})

describe('attempt payload', () => {
    it('sends every vocab key, unanswered as false', () => {
        const content: StudentContent = { type: 'VOCAB_PACK', id: 'c1', withImage: false, items: [words[0]] }
        expect(buildAnswers(content, { 'a:SPELLING': 'true' })).toEqual({
            'a:SPELLING': 'true', 'a:MATCHING': 'false', 'a:PRONUNCIATION': 'false',
        })
    })

    it('keys gaps by page and index and counts empty ones', () => {
        const content: StudentContent = { type: 'GAP_FILLING', id: 'c3', pages: [{ id: 'gp1', imageUrl: null, text: '{0} {1}',
            gaps: [{ index: 0, type: 'TEXT', options: null }, { index: 1, type: 'CHOICE', options: ['x', 'y'] }], wordBank: null }] }
        expect(contentKeys(content)).toEqual(['gp1:0', 'gp1:1'])
        expect(buildAnswers(content, { 'gp1:1': 'y' })).toEqual({ 'gp1:0': '', 'gp1:1': 'y' })
        expect(unansweredCount(content, { 'gp1:1': 'y' })).toBe(1)
    })
})
