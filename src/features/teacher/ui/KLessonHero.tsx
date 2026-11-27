import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { GroupDto, LessonDto } from '@/shared/types'
import { KButton } from './KButton'
import { k } from './kompasClasses'

interface KLessonHeroProps {
    group?: GroupDto
    activeLesson: LessonDto | null
    canStart: boolean
    onStart: () => void
    onMarkAttendance: () => void
    className?: string
}

/**
 * Sahifadagi birinchi ko'rinadigan narsa (kompas "hero" kartasi): tanlangan
 * guruh va bitta asosiy amal. Dars boshlangan bo'lsa amal "davomatni
 * belgilash"ga almashadi — o'qituvchi uchun keyingi qadam shu.
 */
export function KLessonHero({ group, activeLesson, canStart, onStart, onMarkAttendance, className }: KLessonHeroProps) {
    const { t } = useT()
    const details = [
        group?.level?.name && `${t('teacher.level')}: ${group.level.name}`,
        group?.currentMonth && `${t('teacher.currentUnit')}: ${t('teacher.month', { current: group.currentMonth })}`,
        group?.lessonsCount !== undefined && `${t('teacher.lessonsCount')}: ${group.lessonsCount}`,
    ].filter(Boolean)

    return (
        <article className={cn(k.hero, className)}>
            <p className={k.eyebrow}>{t('teacher.selectedGroup')}</p>
            <h2 className={k.heroTitle}>{group?.name ?? t('teacher.selectGroup')}</h2>
            {details.length > 0 && <p className={cn('mt-3 max-w-xl', k.body)}>{details.join(' · ')}</p>}
            {activeLesson && (
                <p className="mt-3 text-sm font-medium text-success-fg">
                    {t('teacher.lessonStarted', { number: activeLesson.title ?? '' })}
                    {activeLesson.lessonDate && ` · ${activeLesson.lessonDate}`}
                </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
                {activeLesson ? (
                    <KButton variant="dark" onClick={onMarkAttendance}>
                        {t('teacher.markAttendance')}
                    </KButton>
                ) : (
                    <KButton variant="dark" disabled={!canStart} onClick={onStart}>
                        {t('teacher.startLesson')}
                    </KButton>
                )}
            </div>
        </article>
    )
}
