import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'
import { cardClasses, text } from './themeClasses'

interface StatCardProps {
    label: string
    value: ReactNode
    icon?: ReactNode
    /** Eskirgan: ikonka doirasi doim urg'u rangida, qiymat e'tiborga olinmaydi. */
    tone?: string
    /** Raqam ostidagi kichik yozuv — faqat HAQIQIY ma'lumot (masalan "+3 bu oyda"). */
    hint?: ReactNode
    /** Qiymat yo'q/xato — raqam xiraroq ko'rinadi. */
    muted?: boolean
    /** Oyna ichida: karta ichidagi karta bo'lmasin, faqat xira fon. */
    compact?: boolean
}

/** Statistika kartasi: sarlavha, katta raqam, o'ng burchakda ikonka (`/teacher` dagidek). */
export function StatCard({ label, value, icon, hint, muted = false, compact = false }: StatCardProps) {
    return (
        <div
            className={cn(
                'flex items-start justify-between gap-2',
                compact ? 'min-w-0 rounded-xl bg-surface-muted p-3' : cardClasses
            )}
        >
            <div className="flex min-w-0 flex-col gap-1">
                <div className="truncate text-sm text-fg-muted">{label}</div>
                <div className={cn(text.metric, muted && 'text-fg-faint')}>{value}</div>
                {hint && <div className="truncate text-xs font-medium text-success-fg">{hint}</div>}
            </div>
            {icon && (
                <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-fg sm:flex [&_svg]:size-5">
                    {icon}
                </span>
            )}
        </div>
    )
}
