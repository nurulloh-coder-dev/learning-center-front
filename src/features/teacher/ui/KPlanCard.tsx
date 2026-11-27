import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { GroupDto } from '@/shared/types'
import { k } from './kompasClasses'

/**
 * Guruh progressi (kompas "oylik maqsad" kartasi): o'tilgan darslar /
 * darajadagi reja. Kenglik `<progress>` bilan — inline `style` ishlatilmaydi
 * (9-qoida), brauzer chizig'i Tailwind variantlari bilan bo'yaladi.
 */
export function KPlanCard({ group }: { group?: GroupDto }) {
    const { t } = useT()
    const done = group?.lessonsCount
    const total = group?.level?.lessonCount
    const percent = done !== undefined && total ? Math.min(100, Math.round((done / total) * 100)) : undefined

    return (
        <article className={cn(k.card, k.cardHover, k.cardPad)}>
            <p className={k.statLabel}>{t('teacher.groupProgress')}</p>
            <p className="mt-2 text-3xl font-bold text-fg">
                {done ?? '—'}
                <span className="text-base font-medium text-fg-muted">
                    {' '}
                    / {total ?? '—'} {t('teacher.lessonsUnit')}
                </span>
            </p>
            {percent !== undefined && <p className="mt-1 text-sm text-success-fg">{t('teacher.planDone', { percent })}</p>}
            <progress
                value={percent ?? 0}
                max={100}
                aria-label={t('teacher.groupProgress')}
                className={cn(
                    'mt-5 block w-full appearance-none overflow-hidden',
                    k.progressTrack,
                    '[&::-webkit-progress-bar]:bg-surface-muted [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-linear-to-r [&::-webkit-progress-value]:from-brand [&::-webkit-progress-value]:to-brand-2 [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-brand'
                )}
            />
        </article>
    )
}
