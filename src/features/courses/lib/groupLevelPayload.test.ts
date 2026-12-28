import { describe, expect, it } from 'vitest'
import { lessonsPerMonth, toCreateGroupLevelPayload, toUpdateGroupLevelPayload, totalLessons } from './groupLevelPayload'

describe('group level payloads', () => {
    it('creates DTO with the course id, without id, and with numeric fields coerced', () => {
        expect(
            toCreateGroupLevelPayload({
                name: 'B1',
                lessonsPerMonth: '5',
                orderNumber: '2',
                durationInMonths: '4',
                monthlyFee: '450000',
            }, 'course-en')
        ).toEqual({
            courseId: 'course-en',
            name: 'B1',
            lessonCount: 20,
            orderNumber: 2,
            durationInMonths: 4,
            monthlyFee: 450000,
        })
    })

    it('oylik to‘lov bo‘sh bo‘lsa 0 yuboradi', () => {
        expect(
            toCreateGroupLevelPayload({
                name: 'B1',
                lessonsPerMonth: '5',
                orderNumber: '2',
                durationInMonths: '4',
                monthlyFee: '',
            }, 'course-en').monthlyFee
        ).toBe(0)
    })

    it('builds the update DTO with name but without orderNumber', () => {
        expect(
            toUpdateGroupLevelPayload({
                id: 'lvl-2',
                name: 'B2',
                lessonsPerMonth: '4',
                orderNumber: '3',
                durationInMonths: '6',
                monthlyFee: '450000',
            })
        ).toEqual({
            name: 'B2',
            lessonCount: 24,
            durationInMonths: 6,
            monthlyFee: 450000,
        })
    })

    it('jami darslar = oyiga darslar × oylar', () => {
        expect(totalLessons('12', '3')).toBe(36)
        expect(totalLessons('', '3')).toBe(0)
    })

    it('tahrirlashda jami sondan oyiga darslar soni chiqariladi', () => {
        expect(lessonsPerMonth(36, 3)).toBe('12')
        // Muddat noma'lum bo'lsa — jami son o'zicha.
        expect(lessonsPerMonth(36, 0)).toBe('36')
        expect(lessonsPerMonth(undefined, 3)).toBe('')
    })
})
