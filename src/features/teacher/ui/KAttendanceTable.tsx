import { useT, type TranslationKey } from '@/shared/i18n'
import { cn, formatDayMonth } from '@/shared/lib'
import { STATUS_TONE } from '@/shared/lib/attendanceStatus'
import type { AttendanceStatus, StudentDto } from '@/shared/types'
import { Avatar, type PastLessonColumn } from '@/shared/ui'
import { badgeToneClasses } from '@/shared/ui/badgeClasses'
import { attendanceSummary } from '../lib/attendanceSummary'
import { k } from './kompasClasses'

interface KAttendanceTableProps {
    students: StudentDto[]
    pastColumns: PastLessonColumn[]
    onSelectStudent: (student: StudentDto) => void
}

/** Davomat ekranidagi belgilar bilan bir xil (+ / − / S) — o'qituvchi ikki xil belgini o'rganmasin. */
const SYMBOL_KEY: Record<AttendanceStatus, TranslationKey> = {
    PRESENT: 'attendance.presentSymbol',
    ABSENT: 'attendance.absentSymbol',
    EXCUSED: 'attendance.excusedSymbol',
}

/** 80% dan yuqori — yaxshi, 50% dan past — e'tibor kerak. */
function rateTone(rate: number): string {
    if (rate >= 80) return 'text-success-fg'
    if (rate >= 50) return 'text-warning-fg'
    return 'text-danger-fg'
}

/**
 * Bosh sahifadagi davomat jadvali — faqat ko'rish uchun (belgilash davomat
 * ekranida). Ism yonida shu oydagi foiz: o'qituvchi kimga e'tibor berishini
 * jadvalni aylantirmasdan ko'radi. Rejadagi bo'sh ustunlar bu yerda
 * chizilmaydi — ular faqat joy egallardi; reja davomat ekranida.
 */
export function KAttendanceTable({ students, pastColumns, onSelectStudent }: KAttendanceTableProps) {
    const { t, locale } = useT()

    return (
        <div className="overflow-x-auto">
            <table className={k.table}>
                <thead className="border-b border-border-base">
                    <tr>
                        <th scope="col" className={cn(k.th, k.thLabel, k.cellFirst, 'sticky left-0 z-10 bg-surface')}>
                            {t('attendance.student')}
                        </th>
                        <th scope="col" className={cn(k.th, k.thLabel, k.cellX, 'text-right')}>
                            {t('teacher.attendanceRate')}
                        </th>
                        {pastColumns.map((column) => (
                            <th key={column.lessonId} scope="col" title={column.lessonTitle} className={cn(k.th, k.cellX, 'text-center')}>
                                {formatDayMonth(column.date, locale)}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                    {students.map((student) => {
                        const { rate } = attendanceSummary(student.id, pastColumns)
                        return (
                            <tr key={student.id} className={cn('group', k.row)}>
                                <td className={cn(k.tdAvatar, k.cellFirst, 'sticky left-0 z-10 bg-surface whitespace-nowrap group-hover:bg-surface-hover')}>
                                    <button
                                        type="button"
                                        onClick={() => onSelectStudent(student)}
                                        className="flex cursor-pointer items-center gap-2.5 text-left font-medium text-fg hover:text-brand"
                                    >
                                        <Avatar name={student.userDto?.fullName} src={student.userDto?.imageUrl} size="sm" colorful />
                                        {student.userDto?.fullName || '—'}
                                    </button>
                                </td>
                                <td className={cn(k.tdAvatar, k.cellX, 'text-right font-semibold tabular-nums', rate === null ? 'text-fg-faint' : rateTone(rate))}>
                                    {rate === null ? '—' : `${rate}%`}
                                </td>
                                {pastColumns.map((column) => {
                                    const entry = column.attendanceMap[student.id]
                                    return (
                                        <td key={column.lessonId} className={cn(k.tdAvatar, k.cellX, 'text-center')}>
                                            {/* Xaritada yo'q o'quvchi — bo'sh katak, "kelmadi" bilan chalkashmasin. */}
                                            {entry && (
                                                <span
                                                    title={[t(`attendance.${entry.status}`), entry.reason].filter(Boolean).join(': ')}
                                                    className={cn(
                                                        'inline-flex size-7 items-center justify-center rounded-lg border text-sm font-semibold',
                                                        badgeToneClasses[STATUS_TONE[entry.status]]
                                                    )}
                                                >
                                                    {t(SYMBOL_KEY[entry.status])}
                                                </span>
                                            )}
                                        </td>
                                    )
                                })}
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}
