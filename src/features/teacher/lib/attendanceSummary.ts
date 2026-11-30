import type { PastLessonColumn } from '@/shared/ui'

export interface AttendanceSummary {
    present: number
    absent: number
    excused: number
    /** Kelgan darslar foizi (0–100); belgilangan dars bo'lmasa `null`. */
    rate: number | null
}

/**
 * O'quvchining shu oydagi davomati.
 *
 * Foiz = kelgan / belgilangan darslar. Sababli ham "kelmagan" hisoblanadi —
 * o'qituvchi uchun muhimi darsda bo'lgan-bo'lmagani. Belgilanmagan dars
 * (xaritada yo'q) hisobga kirmaydi: u "kelmadi" degani emas.
 */
export function attendanceSummary(studentId: string, columns: PastLessonColumn[]): AttendanceSummary {
    let present = 0
    let absent = 0
    let excused = 0

    for (const column of columns) {
        const status = column.attendanceMap[studentId]?.status
        if (status === 'PRESENT') present += 1
        else if (status === 'ABSENT') absent += 1
        else if (status === 'EXCUSED') excused += 1
    }

    const marked = present + absent + excused
    return { present, absent, excused, rate: marked === 0 ? null : Math.round((present / marked) * 100) }
}
