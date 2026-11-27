import { cn } from '@/shared/lib'
import { k } from './kompasClasses'

interface KStatProps {
    label: string
    /** `undefined` — backend hali hisoblamaydi: "—" so'nik ko'rsatiladi, "0" emas. */
    value: number | undefined
    hint?: string
}

export function KStat({ label, value, hint }: KStatProps) {
    return (
        <article className={cn(k.card, k.cardHover, k.cardPadStat)}>
            <p className={k.statLabel}>{label}</p>
            <p className={cn(k.statValue, value === undefined && 'text-fg-faint')}>{value ?? '—'}</p>
            {hint && <p className={cn('mt-3', k.statHint)}>{hint}</p>}
        </article>
    )
}
