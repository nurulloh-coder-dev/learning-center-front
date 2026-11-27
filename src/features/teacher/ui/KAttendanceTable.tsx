import { useT } from '@/shared/i18n'
import { cn, formatDayMonth } from '@/shared/lib'
import { STATUS_TONE } from '@/shared/lib/attendanceStatus'
import type { StudentDto } from '@/shared/types'
import { Avatar, DotBadge, type PastLessonColumn } from '@/shared/ui'
import { k } from './kompasClasses'

interface KAttendanceTableProps {
    students: StudentDto[]
    pastColumns: PastLessonColumn[]
    plannedLessonCount?: number
    onSelectStudent: (student: StudentDto) => void
}

/**
 * Bosh sahifadagi davomat jadvali — faqat ko'rish uchun (belgilash davomat
 * ekranida). Ma'lumot va hisob umumiy `AttendanceTable` bilan bir xil:
 * o'tgan darslar ustunlari + darajadagi rejagacha bo'sh ustunlar.
 * Ko'rinish kompas jadvalidek: chiziqlar yo'q, faqat hover foni.
 */
export function KAttendanceTable({ students, pastColumns, plannedLessonCount, onSelectStudent }: KAttendanceTableProps) {
    const { t, locale } = useT()
    const emptyCount = plannedLessonCount && plannedLessonCount > pastColumns.length ? plannedLessonCount - pastColumns.length : 0
    const emptyKeys = Array.from({ length: emptyCount }, (_, index) => `empty-${index}`)

    return (
        <div className="-mx-3 overflow-x-auto">
            <table className={k.table}>
                <thead>
                    <tr>
                        <th scope="col" className={cn(k.th, 'sticky left-0 z-10 bg-surface-card')}>
                            {t('attendance.student')}
                        </th>
                        {pastColumns.map((column) => (
                            <th key={column.lessonId} scope="col" className={cn(k.th, 'text-center whitespace-nowrap normal-case')}>
                                {formatDayMonth(column.date, locale)}
                            </th>
                        ))}
                        {emptyKeys.map((key) => (
                            <th key={key} scope="col" className={k.th} aria-hidden="true" />
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id} className={cn('group', k.row)}>
                            <td className={cn(k.tdAvatar, 'sticky left-0 z-10 bg-surface-card whitespace-nowrap group-hover:bg-surface-hover')}>
                                <button
                                    type="button"
                                    onClick={() => onSelectStudent(student)}
                                    className="flex cursor-pointer items-center gap-2.5 text-left font-medium text-fg hover:underline"
                                >
                                    <Avatar name={student.userDto?.fullName} src={student.userDto?.imageUrl} size="sm" colorful />
                                    {student.userDto?.fullName || '—'}
                                </button>
                            </td>
                            {pastColumns.map((column) => {
                                const entry = column.attendanceMap[student.id]
                                return (
                                    <td key={column.lessonId} className={cn(k.tdAvatar, 'text-center')}>
                                        {/* Xaritada yo'q o'quvchi — bo'sh katak, "kelmadi" bilan chalkashmasin. */}
                                        {entry && (
                                            <DotBadge tone={STATUS_TONE[entry.status]} title={entry.reason}>
                                                {entry.status.charAt(0)}
                                            </DotBadge>
                                        )}
                                    </td>
                                )
                            })}
                            {emptyKeys.map((key) => (
                                <td key={key} className={k.tdAvatar} />
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
