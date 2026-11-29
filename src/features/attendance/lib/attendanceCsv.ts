import type { LocaleContextValue } from '@/shared/i18n'
import { formatDate, type CsvColumn } from '@/shared/lib'
import type { PastLessonColumn } from '@/shared/ui'
import type { AttendanceStatus, StudentDto } from '@/shared/types'
import type { AttendanceDraft } from '../hooks/useAttendanceDraft'

type Translate = LocaleContextValue['t']
type StatusKey = 'attendance.PRESENT' | 'attendance.ABSENT' | 'attendance.EXCUSED'

function statusText(t: Translate, status: AttendanceStatus, reason?: string): string {
    const text = t(`attendance.${status}` as StatusKey)
    return reason ? `${text} (${reason})` : text
}

/**
 * Davomat jadvalini CSV ustunlariga aylantiradi: o'quvchi, o'tgan darslar
 * va (bo'lsa) hali saqlanmagan qoralama.
 *
 * Qoralama o'tgan darslardan birini tahrirlayotgan bo'lsa, o'sha ustun
 * qoralamadagi holat bilan chiqadi — yangi ustun qo'shilmaydi: eksport
 * ekrandagi jadval bilan bir xil bo'lishi kerak.
 */
export function buildAttendanceCsvColumns(
    t: Translate,
    pastColumns: PastLessonColumn[],
    draft: AttendanceDraft | null
): CsvColumn<StudentDto>[] {
    const columns: CsvColumn<StudentDto>[] = [
        { header: t('attendance.student'), accessor: (student) => student.userDto?.fullName || '—' },
    ]

    const editingPastLessonId =
        draft && pastColumns.some((column) => column.lessonId === draft.lesson.id) ? draft.lesson.id : null

    pastColumns.forEach((column) => {
        const isEditingThisColumn = column.lessonId === editingPastLessonId
        const header = column.date
            ? column.lessonTitle
                ? `${formatDate(column.date)} (${column.lessonTitle})`
                : formatDate(column.date)
            : column.lessonTitle || ''

        columns.push({
            header,
            accessor: (student) => {
                if (isEditingThisColumn && draft) {
                    return statusText(t, draft.statuses[student.id] ?? 'PRESENT', draft.reasons[student.id])
                }
                const entry = column.attendanceMap[student.id]
                return entry ? statusText(t, entry.status, entry.reason) : ''
            },
        })
    })

    if (draft && !editingPastLessonId) {
        const lessonLabel = t('attendance.lessonNumber', { number: draft.lesson.title ?? '' })
        columns.push({
            header: draft.lesson.lessonDate ? `${formatDate(draft.lesson.lessonDate)} (${lessonLabel})` : lessonLabel,
            accessor: (student) => statusText(t, draft.statuses[student.id] ?? 'PRESENT', draft.reasons[student.id]),
        })
    }

    return columns
}
