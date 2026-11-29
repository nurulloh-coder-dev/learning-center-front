import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { GroupDto, LessonDto } from '@/shared/types'
import { formatTimeRange } from '../lib/lessonTime'
import { KButton } from './KButton'
import { k } from './kompasClasses'

interface KLessonHeroProps {
    group?: GroupDto
    /** Backenddan kelgan ism — tarjima qilinmaydi. */
    teacherName?: string
    activeLesson: LessonDto | null
    canStart: boolean
    onStart: () => void
    onOpenAttendance: () => void
    className?: string
}

/**
 * Sahifadagi birinchi ko'rinadigan narsa (kompas "hero" kartasi): salom,
 * tanlangan guruh va uning asosiy ma'lumoti, ikkita amal. Dars boshlangan
 * bo'lsa asosiy amal "davomatni belgilash"ga almashadi — keyingi qadam shu.
 */
export function KLessonHero({
    group,
    teacherName,
    activeLesson,
    canStart,
    onStart,
    onOpenAttendance,
    className,
}: KLessonHeroProps) {
    const { t } = useT()
    const facts = [
        group?.level?.name,
        formatTimeRange(group?.timeTable),
        group?.room && t('teacher.room', { room: group.room }),
        group?.currentMonth && t('teacher.month', { current: group.currentMonth }),
    ].filter((fact): fact is string => Boolean(fact))

    return (
        <article className={cn(k.hero, 'flex flex-col', className)}>
            <p className={k.eyebrow}>
                {teacherName ? t('teacher.welcome', { name: teacherName }) : t('teacher.selectedGroup')}
            </p>
            <h2 className={k.heroTitle}>{group?.name ?? t('teacher.selectGroup')}</h2>

            {facts.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                    {facts.map((fact) => (
                        <li key={fact} className={k.chip}>
                            {fact}
                        </li>
                    ))}
                </ul>
            )}

            {activeLesson && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-success-fg">
                    <span aria-hidden="true" className="size-2 rounded-full bg-success" />
                    {t('teacher.lessonStarted', { number: activeLesson.title ?? '' })}
                </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3 md:mt-auto md:pt-6">
                {activeLesson ? (
                    <KButton variant="dark" onClick={onOpenAttendance}>
                        {t('teacher.markAttendance')}
                    </KButton>
                ) : (
                    <>
                        <KButton variant="dark" disabled={!canStart} onClick={onStart}>
                            {t('teacher.startLesson')}
                        </KButton>
                        <KButton variant="outline" onClick={onOpenAttendance}>
                            {t('attendance.title')}
                        </KButton>
                    </>
                )}
            </div>
        </article>
    )
}
