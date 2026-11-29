import { useT } from '@/shared/i18n'
import { cn, formatTime } from '@/shared/lib'
import type { TodayLesson } from '../hooks/useTodayLessons'
import { lessonPhase } from '../lib/lessonTime'

interface KTodayLessonsProps {
    lessons: TodayLesson[]
    selectedId: string
    now: Date
    onSelect: (groupId: string) => void
}

/**
 * Chap menyu ostidagi "Bugungi darslar" (kompasdagi pastki karta o'rnida).
 *
 * O'qituvchi kunini bir qarashda ko'radi: boshlanish vaqti, guruh, xona
 * (tor ustunda to'liq oraliq sig'maydi, u hero'da). Ketayotgan dars
 * ajralib turadi, o'tganlari xiralashadi. Bosilsa guruh tanlanadi.
 */
export function KTodayLessons({ lessons, selectedId, now, onSelect }: KTodayLessonsProps) {
    const { t } = useT()

    return (
        <section aria-labelledby="today-lessons" className="rounded-2xl border border-border-base bg-surface-card/70 p-4">
            <h2 id="today-lessons" className="text-sm font-semibold text-fg">
                {t('teacher.todayLessons')}
            </h2>

            {lessons.length === 0 ? (
                <p className="mt-2 text-xs text-fg-muted">{t('teacher.noLessonsToday')}</p>
            ) : (
                <ul className="mt-3 flex flex-col gap-1">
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
                                        'flex w-full cursor-pointer items-start gap-3 rounded-xl px-2.5 py-2 text-left transition-colors duration-200 max-lg:min-h-11',
                                        isSelected ? 'bg-surface-hover' : 'hover:bg-surface-hover',
                                        phase === 'past' && 'opacity-55'
                                    )}
                                >
                                    <span className="w-11 shrink-0 pt-px text-xs font-medium text-fg-muted tabular-nums">
                                        {formatTime(lesson.timeTable?.startTime) || '—'}
                                    </span>
                                    {/* "Hozir" xona qatorida — guruh nomi tor ustunda kesilmasin. */}
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-sm font-medium text-fg">{lesson.groupName}</span>
                                        <span className="flex items-center gap-2 text-xs text-fg-muted">
                                            {lesson.room && t('teacher.room', { room: lesson.room })}
                                            {phase === 'now' && (
                                                <span className="flex items-center gap-1 font-medium text-success-fg">
                                                    <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                                                    {t('teacher.now')}
                                                </span>
                                            )}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}
        </section>
    )
}
