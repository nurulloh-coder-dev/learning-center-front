import type { StudentDto } from '@/shared/types'
import type { PastLessonColumn } from '@/shared/ui'
import { attendanceSummary } from './attendanceSummary'

/** Shu foizdan past davomat — o'quvchi e'tibor talab qiladi. */
export const ATTENTION_BELOW = 80
/** Bundan past — jiddiy (qizil). */
export const CRITICAL_BELOW = 50

export interface AttentionItem {
    student: StudentDto
    rate: number
    /** Kelmagan darslar, sabablisi ham. */
    missed: number
}

/** Davomati past o'quvchilar, eng yomonidan. Belgilanmaganlar kirmaydi. */
export function needsAttention(students: StudentDto[], columns: PastLessonColumn[]): AttentionItem[] {
    return students
        .flatMap((student) => {
            const { rate, absent, excused } = attendanceSummary(student.id, columns)
            return rate === null || rate >= ATTENTION_BELOW ? [] : { student, rate, missed: absent + excused }
        })
        .sort((a, b) => a.rate - b.rate)
}
