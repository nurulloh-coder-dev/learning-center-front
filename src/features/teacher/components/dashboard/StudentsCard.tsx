import type { ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import { formatDayMonth } from '@/shared/lib'
import { STATUS_SYMBOL_KEY, STATUS_TONE } from '@/shared/lib/attendanceStatus'
import type { StudentDto } from '@/shared/types'
import { Avatar, type PastLessonColumn } from '@/shared/ui'
import { badgeToneClasses } from '@/shared/ui/badgeClasses'
import { attendanceSummary } from '../../lib/attendanceSummary'
import { cn } from '../../lib/utils'
import { Card, CardTitle } from '../ui/card'

interface StudentsCardProps {
    students: StudentDto[]
    columns: PastLessonColumn[]
    onSelect: (student: StudentDto) => void
    /** Yuklanish, xato yoki bo'sh holat; berilsa jadval o'rnida chiqadi. */
    notice?: ReactNode
    className?: string
}

const HEAD = 'h-10 px-2 text-xs font-medium whitespace-nowrap text-fg-muted'
const FIRST = 'sticky left-0 z-10 bg-surface-card pr-4 pl-4 lg:pl-6'

/**
 * O'quvchilar va shu oydagi davomati — faqat ko'rish uchun, belgilash davomat
 * ekranida. Foiz ism yonida: o'qituvchi jadvalni surmasdan ko'radi.
 */
export function StudentsCard({ students, columns, onSelect, notice, className }: StudentsCardProps) {
    const { t, locale } = useT()

    return (
        <Card className={className}>
            {!notice && <CardTitle>{t('teacher.studentsCount', { count: students.length })}</CardTitle>}
            {notice ?? (
                // Jadval karta chetigacha boradi — telefonda har piksel kerak.
                <div className="-mx-4 overflow-x-auto lg:-mx-6">
                    <table className="w-full border-collapse text-sm">
                        <thead className="border-b border-border-base">
                            <tr>
                                <th scope="col" className={cn(HEAD, FIRST, 'text-left')}>
                                    {t('attendance.student')}
                                </th>
                                <th scope="col" className={cn(HEAD, 'text-right')}>
                                    {t('teacher.attendanceRate')}
                                </th>
                                {columns.map((column) => (
                                    <th key={column.lessonId} scope="col" title={column.lessonTitle} className={cn(HEAD, 'text-center')}>
                                        {formatDayMonth(column.date, locale)}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-base">
                            {students.map((student) => {
                                const { rate } = attendanceSummary(student.id, columns)
                                return (
                                    <tr key={student.id} className="group hover:bg-surface-hover">
                                        <td className={cn(FIRST, 'py-2 whitespace-nowrap group-hover:bg-surface-hover')}>
                                            <button
                                                type="button"
                                                onClick={() => onSelect(student)}
                                                className="flex cursor-pointer items-center gap-2 rounded-lg text-left font-medium text-fg hover:text-accent-fg focus-visible:outline-2 focus-visible:outline-brand"
                                            >
                                                <Avatar name={student.userDto?.fullName} src={student.userDto?.imageUrl} size="sm" colorful />
                                                <span className="max-sm:max-w-32 max-sm:truncate">{student.userDto?.fullName || '—'}</span>
                                            </button>
                                        </td>
                                        <td className="px-2 text-right font-semibold tabular-nums">{rate === null ? '—' : `${rate}%`}</td>
                                        {columns.map((column) => {
                                            const entry = column.attendanceMap[student.id]
                                            return (
                                                <td key={column.lessonId} className="px-2 text-center">
                                                    {/* Xaritada yo'q o'quvchi — bo'sh katak, "kelmadi" bilan chalkashmasin. */}
                                                    {entry && (
                                                        <span
                                                            title={[t(`attendance.${entry.status}`), entry.reason].filter(Boolean).join(': ')}
                                                            className={cn(
                                                                'inline-flex size-7 items-center justify-center rounded-lg border text-sm font-semibold',
                                                                badgeToneClasses[STATUS_TONE[entry.status]]
                                                            )}
                                                        >
                                                            {t(STATUS_SYMBOL_KEY[entry.status])}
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
            )}
        </Card>
    )
}
