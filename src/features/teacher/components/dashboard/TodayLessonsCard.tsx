import { useT } from '@/shared/i18n'
import { formatTime } from '@/shared/lib'
import type { TodayLesson } from '../../hooks/useTodayLessons'
import { text } from '../../lib/dashboardTheme'
import { lessonPhase } from '../../lib/lessonTime'
import { cn } from '../../lib/utils'
import { Card, CardTitle } from '../ui/card'

interface TodayLessonsCardProps {
    lessons: TodayLesson[]
    selectedId: string
    now: Date
    onSelect: (groupId: string) => void
    className?: string
}

/** Bugungi darslar. O'tganlari xiralashadi, ketayotgani belgilanadi; bosilsa guruh tanlanadi. */
export function TodayLessonsCard({ lessons, selectedId, now, onSelect, className }: TodayLessonsCardProps) {
    const { t } = useT()

    return (
        <Card className={className}>
            <CardTitle>{t('teacher.todayLessons')}</CardTitle>
            {lessons.length === 0 ? (
                <p className={text.body}>{t('teacher.noLessonsToday')}</p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {lessons.map((lesson) => {
                        const phase = lessonPhase(lesson.timeTable, now)
                        const isSelected = lesson.groupId === selectedId
                        return (
                            <li key={lesson.groupId}>
                                <button
                                    type="button"
                                    aria-current={isSelected ? 'true' : undefined}
                                    onClick={() => onSelect(lesson.groupId)}
                                    className={cn(
                                        'flex min-h-11 w-full cursor-pointer items-center gap-4 rounded-xl border px-4 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand',
                                        isSelected ? 'border-brand bg-accent-soft' : 'border-border-base hover:bg-surface-hover'
                                    )}
                                >
                                    <span className={cn('text-sm font-semibold tabular-nums', phase === 'past' ? 'text-fg-faint' : 'text-fg')}>
                                        {formatTime(lesson.timeTable?.startTime) || '—'}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className={cn('block truncate text-sm font-medium', phase === 'past' ? 'text-fg-faint' : 'text-fg')}>
                                            {lesson.groupName}
                                        </span>
                                        {lesson.room && <span className={text.caption}>{t('teacher.room', { room: lesson.room })}</span>}
                                    </span>
                                    {phase === 'now' && (
                                        <span className="flex items-center gap-1 text-xs font-medium text-success-fg">
                                            <span aria-hidden="true" className="size-2 rounded-full bg-success" />
                                            {t('teacher.now')}
                                        </span>
                                    )}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}
        </Card>
    )
}
