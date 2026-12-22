import { useT } from '@/shared/i18n'
import type { GroupDto, LessonDto } from '@/shared/types'
import { Button } from '@/shared/ui'
import { text } from '../../lib/dashboardTheme'
import { formatTimeRange } from '../../lib/lessonTime'

interface GroupHeaderProps {
    group?: GroupDto
    activeLesson: LessonDto | null
    canStart: boolean
    onStart: () => void
    onOpenAttendance: () => void
}

/**
 * Tanlangan guruh va asosiy amal. Dars boshlangan bo'lsa asosiy tugma
 * "davomatni belgilash" ga almashadi — keyingi qadam shu.
 */
export function GroupHeader({ group, activeLesson, canStart, onStart, onOpenAttendance }: GroupHeaderProps) {
    const { t } = useT()
    const done = group?.lessonsCount
    const total = group?.level?.lessonCount
    const facts = [
        group?.level?.name,
        formatTimeRange(group?.timeTable),
        group?.room && t('teacher.room', { room: group.room }),
        group?.currentMonth && t('teacher.month', { current: group.currentMonth }),
        done !== undefined && total ? `${done} / ${total} ${t('teacher.lessonsUnit')}` : undefined,
    ].filter((fact): fact is string => Boolean(fact))

    return (
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-col gap-1">
                <h2 className={`${text.heading} truncate`}>{group?.name ?? t('teacher.selectGroup')}</h2>
                {facts.length > 0 && (
                    <ul className={`${text.body} flex flex-wrap gap-x-4 gap-y-1`}>
                        {facts.map((fact) => (
                            <li key={fact}>{fact}</li>
                        ))}
                    </ul>
                )}
                {activeLesson && (
                    <p className="flex items-center gap-2 text-sm font-medium text-success-fg">
                        <span aria-hidden="true" className="size-2 rounded-full bg-success" />
                        {t('teacher.lessonStarted', { number: activeLesson.title ?? '' })}
                    </p>
                )}
            </div>
            <div className="flex shrink-0 gap-2 max-sm:*:flex-1">
                {activeLesson ? (
                    <Button variant="primary" onClick={onOpenAttendance}>
                        {t('teacher.markAttendance')}
                    </Button>
                ) : (
                    <>
                        <Button variant="primary" disabled={!canStart} onClick={onStart}>
                            {t('teacher.startLesson')}
                        </Button>
                        <Button onClick={onOpenAttendance}>{t('attendance.title')}</Button>
                    </>
                )}
            </div>
        </section>
    )
}
