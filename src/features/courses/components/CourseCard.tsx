import { Link } from 'react-router-dom'
import { useT } from '@/shared/i18n'
import type { CourseDto } from '@/shared/types'

/** Kartada shundan ortiq daraja ko'rsatilmaydi — kartalar balandligi bir-biriga yaqin qolsin. */
const VISIBLE_LEVELS = 6

/**
 * Kurs kartasi: nomi va darajalari tartib bilan. Butun karta — havola:
 * administrator kursning istalgan joyini bossa, ichiga kiradi.
 */
export function CourseCard({ course }: { course: CourseDto }) {
    const { t } = useT()
    const levels = course.levels ?? []
    const shown = levels.slice(0, VISIBLE_LEVELS)
    const hidden = levels.length - shown.length

    return (
        <Link
            to={`/courses/${course.id}`}
            className="group flex h-full min-w-0 flex-col rounded-card border border-border-base bg-surface-card p-5 text-fg shadow-[var(--shadow-card)] transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
            <div className="flex items-baseline justify-between gap-3">
                <h2 className="truncate text-base font-semibold">{course.name}</h2>
                <span className="shrink-0 text-xs text-fg-muted">
                    {t('course.levelCount', { count: levels.length })}
                </span>
            </div>

            {levels.length === 0 ? (
                <p className="mt-4 text-sm text-fg-faint">{t('course.noLevels')}</p>
            ) : (
                <ol className="mt-3">
                    {shown.map((level, index) => (
                        <li
                            key={level.id}
                            className="flex items-center gap-3 border-t border-border-base py-2 text-sm first:border-t-0"
                        >
                            <span className="w-4 shrink-0 text-right text-xs tabular-nums text-fg-faint">
                                {index + 1}
                            </span>
                            <span className="truncate">{level.name}</span>
                        </li>
                    ))}
                </ol>
            )}

            {hidden > 0 && <p className="pl-7 text-xs text-fg-muted">{t('course.moreLevels', { count: hidden })}</p>}

            <span className="mt-auto pt-4 text-sm font-medium text-brand group-hover:underline">
                {t('course.open')}
                <span aria-hidden="true"> →</span>
            </span>
        </Link>
    )
}
