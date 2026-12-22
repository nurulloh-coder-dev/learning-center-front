import { describe, expect, it } from 'vitest'
import { attendanceTrend } from './attendanceTrend'

describe('attendanceTrend', () => {
    it("darslarni eskidan yangiga tartiblaydi va foizni belgilanganlardan hisoblaydi", () => {
        const points = attendanceTrend([
            { lessonId: '2', date: '2026-08-05', attendanceMap: { a: { status: 'PRESENT' }, b: { status: 'PRESENT' } } },
            {
                lessonId: '1',
                date: '2026-08-03',
                attendanceMap: { a: { status: 'PRESENT' }, b: { status: 'ABSENT' }, c: { status: 'EXCUSED' } },
            },
        ])
        expect(points.map(({ lessonId, present, marked, rate }) => ({ lessonId, present, marked, rate }))).toEqual([
            { lessonId: '1', present: 1, marked: 3, rate: 33 },
            { lessonId: '2', present: 2, marked: 2, rate: 100 },
        ])
    })

    it('belgilanmagan yoki sanasiz darsni 0% deb chizmaydi', () => {
        expect(
            attendanceTrend([
                { lessonId: '1', date: '2026-08-03', attendanceMap: {} },
                { lessonId: '2', attendanceMap: { a: { status: 'PRESENT' } } },
            ])
        ).toEqual([])
    })
})
