import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'

interface DashboardCardProps {
    title: string
    subtitle?: string
    action?: ReactNode
    className?: string
    children: ReactNode
}

/**
 * Dashboard bloki: sarlavha, ixtiyoriy tugma, kontent. Nomi tarixiy —
 * endi KARTASIZ: ramka, fon va soya o'rniga ustida yupqa chiziq
 * (o'qituvchi `DESIGN.md` → "Ierarxiya").
 */
export function DashboardCard({ title, subtitle, action, className, children }: DashboardCardProps) {
    return (
        <section className={cn('flex flex-col border-t border-border-base pt-5', className)}>
            <header className="mb-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <h3 className="text-base font-semibold text-fg">{title}</h3>
                    {subtitle && <p className="mt-0.5 text-xs text-fg-muted">{subtitle}</p>}
                </div>
                {action}
            </header>
            {children}
        </section>
    )
}
