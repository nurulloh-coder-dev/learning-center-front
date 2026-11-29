import { useT } from '@/shared/i18n'
import type { GroupDto, LessonDto } from '@/shared/types'
import { formatTimeRange } from '../lib/lessonTime'
import { KButton } from './KButton'

interface KLessonHeroProps {
    group?: GroupDto
    activeLesson: LessonDto | null
    canStart: boolean
    onStart: () => void
    onOpenAttendance: () => void
}

/**
 * Tanlangan guruh sarlavhasi: nom, bir qator kulrang ma'lumot va amallar.
 *
 * Kartasiz — ilgari daraja, mavzu, darslar soni alohida kartochkalarda
 * turardi va sahifa "qutilar"dan iborat bo'lib qolgandi. Bu yerda hammasi
 * bitta o'qiladigan qatorda. Dars boshlangan bo'lsa asosiy amal
 * "davomatni belgilash"ga almashadi — keyingi qadam shu.
 */
export function KLessonHero({ group, activeLesson, canStart, onStart, onOpenAttendance }: KLessonHeroProps) {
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
        <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
                <h2 className="truncate text-2xl font-semibold tracking-tight text-fg">
                    {group?.name ?? t('teacher.selectGroup')}
                </h2>
                {facts.length > 0 && <p className="mt-1 text-sm text-fg-muted">{facts.join(' · ')}</p>}
                {activeLesson && (
                    <p className="mt-2 flex items-center gap-2 text-sm font-medium text-success-fg">
                        <span aria-hidden="true" className="size-2 rounded-full bg-success" />
                        {t('teacher.lessonStarted', { number: activeLesson.title ?? '' })}
                    </p>
                )}
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
                {activeLesson ? (
                    <KButton variant="primary" onClick={onOpenAttendance}>
                        {t('teacher.markAttendance')}
                    </KButton>
                ) : (
                    <>
                        <KButton variant="primary" disabled={!canStart} onClick={onStart}>
                            {t('teacher.startLesson')}
                        </KButton>
                        <KButton variant="secondary" onClick={onOpenAttendance}>
                            {t('attendance.title')}
                        </KButton>
                    </>
                )}
            </div>
        </section>
    )
}
