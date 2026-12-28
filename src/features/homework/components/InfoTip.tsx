import { useId, useState, type ReactNode } from 'react'
import { cn } from '@/shared/lib'

/**
 * "i" belgisi: sichqoncha olib borilsa yoki bosilsa izoh chiqadi. Bosish — telefon
 * uchun (u yerda "hover" yo'q); yana bosilsa yoki fokus ketsa yopiladi.
 */
export function InfoTip({ label, children }: { label: string; children: ReactNode }) {
    const [open, setOpen] = useState(false)
    const id = useId()
    return (
        <span className="group relative inline-flex">
            <button type="button" aria-label={label} aria-expanded={open} aria-describedby={id}
                onClick={() => setOpen((v) => !v)} onBlur={() => setOpen(false)}
                className="grid size-5 place-items-center rounded-full border border-border-strong font-serif text-[11px] font-bold text-fg-muted italic hover:border-accent hover:text-accent">
                i
            </button>
            <span id={id} role="tooltip"
                className={cn('absolute top-7 left-1/2 z-20 w-72 -translate-x-1/2 rounded-lg border border-border-base bg-surface-card p-3 text-xs leading-relaxed text-fg shadow-lg',
                    open ? 'block' : 'hidden group-hover:block')}>
                {children}
            </span>
        </span>
    )
}
