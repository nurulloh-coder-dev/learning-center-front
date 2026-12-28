import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'

/**
 * Nuqtali "kanvas" (Railway'dagidek) — kartalar markazda. Bitta karta o'rtada turadi,
 * ko'p bo'lsa yonma-yon tizilib, sig'masa keyingi qatorga o'tadi.
 */
export function ChoiceCanvas({ label, children }: { label: string; children: ReactNode }) {
    return (
        <section aria-label={label}
            className="flex min-h-[60vh] flex-wrap content-center items-center justify-center gap-5 rounded-card border border-border-base bg-surface-muted bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1px)] bg-size-[20px_20px] p-6 sm:p-10">
            {children}
        </section>
    )
}

/** Kanvasdagi bitta tanlov kartasi: nom, ostida izoh, pastda holat nuqtasi. */
export function ChoiceCard({ title, subtitle, status, active, onClick, mark }: {
    title: string
    subtitle?: string
    status: string
    /** Yashil nuqta — ichida nimadir bor; xira — bo'sh. */
    active: boolean
    mark: ReactNode
    onClick: () => void
}) {
    return (
        <button type="button" onClick={onClick}
            className="flex w-full flex-col gap-6 rounded-card border border-border-base bg-surface-card p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-md sm:w-64">
            <span className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft font-display text-sm font-bold text-accent-fg">
                    {mark}
                </span>
                <span className="min-w-0">
                    <span className="block truncate font-semibold text-fg">{title}</span>
                    {subtitle && <span className="block truncate text-sm text-fg-muted">{subtitle}</span>}
                </span>
            </span>
            <span className="flex items-center gap-2 text-sm">
                <span className={cn('size-2 rounded-full', active ? 'bg-success' : 'bg-fg-faint')} />
                <span className={active ? 'text-success-fg' : 'text-fg-muted'}>{status}</span>
            </span>
        </button>
    )
}
