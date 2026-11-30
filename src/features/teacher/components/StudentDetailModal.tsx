import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Avatar, Button, Modal } from '@/shared/ui'
import type { TranslationKey } from '@/shared/i18n'
import type { StudentDto } from '@/shared/types'
import type { AttendanceSummary } from '../lib/attendanceSummary'

const ROWS: { labelKey: TranslationKey; get: (student: StudentDto) => string | undefined }[] = [
    { labelKey: 'field.phone', get: (student) => student.userDto?.phone },
    { labelKey: 'field.birthDate', get: (student) => student.userDto?.birthDate },
    { labelKey: 'field.parentPhone', get: (student) => student.parentPhone },
]

interface StudentDetailModalProps {
    student: StudentDto
    /** Shu oydagi davomat — jadvaldagi foiz qayerdan kelganini ko'rsatadi. */
    summary?: AttendanceSummary
    onClose: () => void
}

export function StudentDetailModal({ student, summary, onClose }: StudentDetailModalProps) {
    const { t } = useT()
    const counts = summary && [
        { label: t('attendance.PRESENT'), value: summary.present, tone: 'text-success-fg' },
        { label: t('attendance.ABSENT'), value: summary.absent, tone: 'text-danger-fg' },
        { label: t('attendance.EXCUSED'), value: summary.excused, tone: 'text-fg' },
    ]

    return (
        <Modal
            title={
                <span className="flex items-center gap-3">
                    <Avatar name={student.userDto?.fullName} src={student.userDto?.imageUrl} size="lg" colorful />
                    <span className="min-w-0 truncate">{student.userDto?.fullName || '—'}</span>
                </span>
            }
            onClose={onClose}
            footer={<Button onClick={onClose}>{t('common.close')}</Button>}
        >
            {counts && summary?.rate != null && (
                <div className="mb-5 grid grid-cols-3 gap-3">
                    {counts.map((count) => (
                        <div key={count.label} className="rounded-xl bg-surface-muted px-3 py-2.5">
                            <p className="text-xs text-fg-muted">{count.label}</p>
                            <p className={cn('mt-0.5 text-lg font-semibold tabular-nums', count.tone)}>{count.value}</p>
                        </div>
                    ))}
                </div>
            )}

            <dl className="divide-y divide-border-base">
                {ROWS.map((row) => (
                    <div key={row.labelKey} className="flex items-center justify-between gap-3 py-3 text-sm">
                        <dt className="text-fg-muted">{t(row.labelKey)}</dt>
                        <dd className="truncate font-medium text-fg tabular-nums">{row.get(student) || '—'}</dd>
                    </div>
                ))}
            </dl>
        </Modal>
    )
}
