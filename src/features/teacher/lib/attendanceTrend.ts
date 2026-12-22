import type { PastLessonColumn } from '@/shared/ui'

export interface AttendanceTrendPoint {
    lessonId: string
    lessonTitle?: string
    date: string
    present: number
    marked: number
    /** Kelganlar foizi, 0–100. */
    rate: number
}

/**
 * Har dars uchun davomat foizi — grafik nuqtalari, eskidan yangiga.
 *
 * Sanasi yo'q yoki hech kim belgilanmagan dars tushib qoladi: uni 0% deb
 * chizsak "hech kim kelmagan" deb o'qilardi. Sababli — "kelmagan"
 * (`attendanceSummary` bilan bir xil hisob).
 */
export function attendanceTrend(columns: PastLessonColumn[]): AttendanceTrendPoint[] {
    return columns
        .flatMap((column) => {
            const entries = Object.values(column.attendanceMap)
            if (!column.date || entries.length === 0) return []
            const present = entries.filter((entry) => entry.status === 'PRESENT').length
            return {
                lessonId: column.lessonId,
                lessonTitle: column.lessonTitle,
                date: column.date,
                present,
                marked: entries.length,
                rate: Math.round((present / entries.length) * 100),
            }
        })
        .sort((a, b) => a.date.localeCompare(b.date))
}
