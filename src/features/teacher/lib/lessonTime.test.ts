import { describe, expect, it } from 'vitest'
import type { TimeTableDto } from '@/shared/types'
import { byStartTime, formatTimeRange, lessonPhase } from './lessonTime'

const morning: TimeTableDto = { dayType: 'ODD', startTime: '09:00:00', endTime: '10:30:00' }
const evening: TimeTableDto = { dayType: 'ODD', startTime: '18:00:00', endTime: '20:00:00' }

function at(time: string): Date {
    return new Date(`2026-11-30T${time}`)
}

describe('lessonPhase', () => {
    it('boshlanishdan oldin — oldinda, oraliqda — hozir, keyin — o’tgan', () => {
        expect(lessonPhase(morning, at('08:59'))).toBe('upcoming')
        expect(lessonPhase(morning, at('09:00'))).toBe('now')
        expect(lessonPhase(morning, at('10:29'))).toBe('now')
        expect(lessonPhase(morning, at('10:30'))).toBe('past')
    })

    it('vaqt noma’lum bo’lsa holat aytilmaydi', () => {
        expect(lessonPhase(undefined, at('09:00'))).toBeNull()
        expect(lessonPhase({ startTime: '09:00:00' }, at('09:00'))).toBeNull()
    })
})

describe('formatTimeRange', () => {
    it('soniyasiz oraliq qaytaradi', () => {
        expect(formatTimeRange(morning)).toBe('09:00–10:30')
        expect(formatTimeRange({ startTime: '15:00:00' })).toBe('15:00')
        expect(formatTimeRange(undefined)).toBeUndefined()
    })
})

describe('byStartTime', () => {
    it('erta dars oldin, vaqti yo’q oxirida', () => {
        const sorted = [undefined, evening, morning].sort(byStartTime)
        expect(sorted).toEqual([morning, evening, undefined])
    })
})
