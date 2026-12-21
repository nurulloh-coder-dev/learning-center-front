import { describe, expect, it } from 'vitest'
import { buildGroupTrend, summarizeGroups } from './groupTrend'

const now = new Date(2026, 11, 15)

describe('buildGroupTrend', () => {
    it("bo'sh oylarni 0 bilan to'ldiradi va tartibni saqlaydi", () => {
        const points = buildGroupTrend([], 3, now)
        expect(points.map((point) => point.month)).toEqual(['2026-10', '2026-11', '2026-12'])
        expect(points.every((point) => point.groups === 0 && point.students === 0)).toBe(true)
    })

    it("guruhlarni boshlangan oyi bo'yicha yig'adi, oraliqdan tashqarisini tashlaydi", () => {
        const points = buildGroupTrend(
            [
                { id: '1', startDate: '2026-12-01', activeStudentsCount: 10 },
                { id: '2', startDate: '2026-12-20', activeStudentsCount: 5 },
                { id: '3', startDate: '2026-11-03' },
                { id: '4', startDate: '2025-01-01', activeStudentsCount: 99 },
                { id: '5' },
            ],
            2,
            now
        )
        expect(points).toEqual([
            { month: '2026-11', groups: 1, students: 0 },
            { month: '2026-12', groups: 2, students: 15 },
        ])
    })
})

describe('summarizeGroups', () => {
    it('tugagan guruhlarni faol hisoblamaydi', () => {
        expect(
            summarizeGroups([
                { id: '1', status: 'ONGOING', activeStudentsCount: 8 },
                { id: '2', status: 'STARTING', activeStudentsCount: 2 },
                { id: '3', status: 'COMPLETED', activeStudentsCount: 30 },
            ])
        ).toEqual({ active: 2, students: 10 })
    })
})
