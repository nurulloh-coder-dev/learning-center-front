import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { Button } from '@/shared/ui'
import type { EnrollmentDto } from '../api/enrollmentApi'
import { RemoveFromGroupForm } from './RemoveFromGroupForm'

interface EnrolledStudentListProps {
    enrollments: EnrollmentDto[]
    isLoading: boolean
    /** Yangi qo'shilgan o'quvchi — ro'yxatda ajratib ko'rsatiladi. */
    highlightStudentId?: string
    isRemoving: boolean
    onRemove: (enrollmentId: string, reason: string) => void
}

/** Guruhdagi o'quvchilar. Ism va telefon backenddan — tarjima qilinmaydi. */
export function EnrolledStudentList({
    enrollments,
    isLoading,
    highlightStudentId,
    isRemoving,
    onRemove,
}: EnrolledStudentListProps) {
    const { t } = useT()
    const [removingId, setRemovingId] = useState('')

    return (
        <section aria-labelledby="enrolled-title" className="flex min-w-0 flex-col gap-2">
            <h3 id="enrolled-title" className="text-sm font-semibold text-fg">
                {t('group.enrolled.title', { count: enrollments.length })}
            </h3>
            {isLoading && <p className="text-sm text-fg-faint">{t('common.loading')}</p>}
            {!isLoading && enrollments.length === 0 && (
                <p className="rounded-lg border border-dashed border-border-base px-3 py-4 text-center text-sm text-fg-muted">
                    {t('group.enrolled.empty')}
                </p>
            )}
            <ul className="flex max-h-[45vh] flex-col overflow-y-auto">
                {enrollments.map((item, index) => (
                    <li
                        key={item.id ?? item.studentId}
                        className={
                            item.studentId === highlightStudentId
                                ? 'rounded-md border-b border-border-base bg-success/10 px-2 py-2.5 last:border-b-0'
                                : 'border-b border-border-base px-2 py-2.5 last:border-b-0'
                        }
                    >
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex min-w-0 items-baseline gap-2.5">
                                <span className="w-5 shrink-0 text-right text-xs text-fg-faint">{index + 1}</span>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-fg">{item.fullName || '—'}</p>
                                    <p className="truncate font-mono text-xs text-fg-faint">{item.phone || '—'}</p>
                                </div>
                            </div>
                            {item.id && removingId !== item.id && (
                                <Button size="sm" variant="danger" onClick={() => setRemovingId(item.id ?? '')}>
                                    {t('admin.removeFromGroup')}
                                </Button>
                            )}
                        </div>
                        {item.id && removingId === item.id && (
                            <RemoveFromGroupForm
                                isPending={isRemoving}
                                onSubmit={(reason) => {
                                    onRemove(item.id ?? '', reason)
                                    setRemovingId('')
                                }}
                                onCancel={() => setRemovingId('')}
                            />
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}
