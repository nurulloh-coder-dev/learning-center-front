import { describe, expect, it } from 'vitest'
import { lessonStartWarnings } from './lessonStartWarning'

// 2026-11-30 — dushanba (toq kun), 12-01 — seshanba (juft kun).
const MONDAY = new Date('2026-11-30T10:00')
const TUESDAY = new Date('2026-12-01T10:00')

describe('lessonStartWarnings', () => {
    it('guruh kuni va bugun dars bo‘lmagan bo‘lsa — ogohlantirish yo‘q', () => {
        expect(lessonStartWarnings('ODD', ['2026-11-27'], MONDAY)).toEqual([])
    })

    it('guruh kuni emas', () => {
        expect(lessonStartWarnings('ODD', [], TUESDAY)).toEqual(['notLessonDay'])
    })

    it('bugun allaqachon dars bo‘lgan — sana vaqt bilan kelsa ham', () => {
        expect(lessonStartWarnings('ODD', ['2026-11-30T09:05:00'], MONDAY)).toEqual(['alreadyToday'])
    })

    it('guruh turi noma’lum bo‘lsa kun tekshirilmaydi', () => {
        expect(lessonStartWarnings(undefined, [undefined], TUESDAY)).toEqual([])
    })
})
