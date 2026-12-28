import { useNavigate } from 'react-router-dom'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { cn, formatDate } from '@/shared/lib'
import { ErrorBox, Panel } from '@/shared/ui'
import type { StudentAssignmentItemDto } from '@/shared/types'

/**
 * Dashboarddagi uy vazifalari: eng yangisi tepada, katta va bosiladigan.
 * Holat foizdan: 0 — boshlanmagan, 1–99 — jarayonda, 100 — bajarilgan.
 * Muddat (dueAt) backendda hali yo'q — "kechikkan" holati shuning uchun yo'q.
 */
export function HomeworkCard({ items, isLoading, error }: { items: StudentAssignmentItemDto[]; isLoading: boolean; error: unknown }) {
    const { t } = useT()
    const navigate = useNavigate()

    if (error) return <ErrorBox>{errorMessage(error)}</ErrorBox>

    return (
        <Panel className="p-4 sm:p-5">
            <h2 className="mb-3 font-display text-lg font-semibold text-fg">{t('student.homework')}</h2>
            {isLoading ? (
                <p className="text-sm text-fg-muted">{t('common.loading')}</p>
            ) : items.length === 0 ? (
                <p className="rounded-lg border border-dashed border-border-strong px-4 py-6 text-center text-sm text-fg-muted">
                    {t('student.homeworkEmpty')}
                </p>
            ) : (
                <ul className="space-y-2">
                    {items.map((item, i) => {
                        const done = item.percentDone >= 100
                        const state = done ? 'done' : item.percentDone > 0 ? 'progress' : 'new'
                        return (
                            <li key={item.assignmentId}>
                                <button type="button" onClick={() => navigate(`/homework/do/${item.assignmentId}`)}
                                    className={cn('flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-surface-hover',
                                        i === 0 && !done ? 'border-accent bg-accent-soft/40' : 'border-border-base bg-surface-card')}>
                                    <span className="grid min-w-12 place-items-center rounded-lg bg-surface-muted px-2 py-2 font-mono font-semibold text-fg">
                                        {item.homeworkTitle}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-sm font-medium text-fg">{item.groupName}</span>
                                        <span className="block text-xs text-fg-muted">{formatDate(item.assignedDate)}</span>
                                        <progress value={item.percentDone} max={100} aria-label={t('student.homeworkProgress', { title: item.homeworkTitle })}
                                            className={cn('mt-1.5 block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-surface-muted [&::-webkit-progress-bar]:bg-surface-muted',
                                                done ? '[&::-moz-progress-bar]:bg-success [&::-webkit-progress-value]:bg-success'
                                                    : '[&::-moz-progress-bar]:bg-accent [&::-webkit-progress-value]:bg-accent')} />
                                    </span>
                                    <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold',
                                        done ? 'bg-success-soft text-success-fg' : state === 'progress' ? 'bg-accent-soft text-accent-fg' : 'bg-accent text-fg-inverted')}>
                                        {done ? t('student.homeworkDone') : state === 'progress' ? `${item.percentDone}%` : t('student.homeworkStart')}
                                    </span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}
        </Panel>
    )
}
