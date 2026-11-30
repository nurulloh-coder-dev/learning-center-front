import { describe, expect, it } from 'vitest'
import type { PastLessonColumn } from '@/shared/ui'
import { attendanceSummary } from './attendanceSummary'

const columns: PastLessonColumn[] = [
    { lessonId: 'a1', attendanceMap: { s1: { status: 'PRESENT' }, s2: { status: 'ABSENT' } } },
    { lessonId: 'a2', attendanceMap: { s1: { status: 'PRESENT' }, s2: { status: 'EXCUSED', reason: 'Kasal' } } },
    { lessonId: 'a3', attendanceMap: { s1: { status: 'ABSENT' } } },
]

describe('attendanceSummary', () => {
    it('kelgan / belgilangan darslar foizini hisoblaydi', () => {
        expect(attendanceSummary('s1', columns)).toEqual({ present: 2, absent: 1, excused: 0, rate: 67 })
    })

    it('sababli kelmagan ham foizni tushiradi, belgilanmagan dars hisobga kirmaydi', () => {
        expect(attendanceSummary('s2', columns)).toEqual({ present: 0, absent: 1, excused: 1, rate: 0 })
    })

    it('hech bir dars belgilanmagan bo’lsa foiz yo’q', () => {
        expect(attendanceSummary('s9', columns).rate).toBeNull()
        expect(attendanceSummary('s1', []).rate).toBeNull()
    })
})
