import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { StudentAssignmentViewDto } from '@/shared/types'
import { contentKeys } from '../lib/attemptPayload'
import { CONTENT_STYLE } from './contentTypeStyle'
import { ProgressBar } from './ProgressBar'

/** Vazifa bo'limlari ro'yxati: har biri holati bilan. Bosilgan bo'lim ochiladi. */
export function AssignmentOverview({ view, onOpen }: { view: StudentAssignmentViewDto; onOpen: (contentId: string) => void }) {
    const { t } = useT()
    // Umumiy foiz: to'g'ri javoblar ÷ hamma savollar (backend dashboardda ham shunday hisoblaydi).
    const total = view.contents.reduce((n, c) => n + contentKeys(c).length, 0)
    const correct = Object.values(view.progress).reduce((n, p) => n + Object.values(p.results).filter(Boolean).length, 0)
    const overall = total ? Math.min(100, Math.round((correct * 100) / total)) : 0

    return (
        <div className="mx-auto max-w-2xl">
            <h1 className="font-display text-2xl font-semibold text-fg">{t('hw.do.heading', { title: view.homeworkTitle })}</h1>
            <div className="mt-3 flex items-center gap-3">
                <ProgressBar value={overall} label={t('hw.do.overall')} tone={overall === 100 ? 'success' : 'accent'} />
                <span className="shrink-0 font-mono text-sm font-semibold text-fg">{overall}%</span>
            </div>

            <ol className="mt-6 space-y-3">
                {view.contents.map((content, i) => {
                    const progress = view.progress[content.id]
                    const done = progress?.correctPercentage === 100
                    return (
                        <li key={content.id}>
                            <button type="button" onClick={() => onOpen(content.id)}
                                className="flex w-full items-center gap-4 rounded-card border border-border-base bg-surface-card p-4 text-left shadow-xs transition-colors hover:border-accent hover:bg-surface-hover">
                                <span className={cn('grid size-12 shrink-0 place-items-center rounded-xl font-mono text-base font-bold', CONTENT_STYLE[content.type].tile)}>
                                    {done ? '✓' : CONTENT_STYLE[content.type].mark}
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block font-semibold text-fg">{i + 1}. {t(`hw.type.${content.type}`)}</span>
                                    <span className="block text-sm text-fg-muted">
                                        {progress
                                            ? t('hw.do.status', { percent: progress.correctPercentage, n: progress.attemptCount })
                                            : t('hw.do.notStarted', { count: contentKeys(content).length })}
                                    </span>
                                </span>
                                <span className={cn('shrink-0 rounded-full px-3 py-1 text-sm font-semibold',
                                    done ? 'bg-success-soft text-success-fg' : progress ? 'bg-accent-soft text-accent-fg' : 'bg-accent text-fg-inverted')}>
                                    {done ? t('hw.do.again') : progress ? t('hw.do.improve') : t('hw.do.start')}
                                </span>
                            </button>
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}
