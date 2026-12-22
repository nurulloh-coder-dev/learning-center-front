import { describe, expect, it } from 'vitest'
import type { PastLessonColumn } from '@/shared/ui'
import { needsAttention } from './needsAttention'

const columns: PastLessonColumn[] = [
    { lessonId: '1', attendanceMap: { a: { status: 'PRESENT' }, b: { status: 'ABSENT' }, c: { status: 'EXCUSED' } } },
    { lessonId: '2', attendanceMap: { a: { status: 'PRESENT' }, b: { status: 'ABSENT' }, c: { status: 'PRESENT' } } },
]

describe('needsAttention', () => {
    it("davomati pastlarni eng yomonidan boshlab beradi, yaxshisi va belgilanmagani kirmaydi", () => {
        const items = needsAttention([{ id: 'a' }, { id: 'c' }, { id: 'b' }, { id: 'yangi' }], columns)
        expect(items.map(({ student, rate, missed }) => [student.id, rate, missed])).toEqual([
            ['b', 0, 2],
            ['c', 50, 1],
        ])
    })
})
