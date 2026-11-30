import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'

/** Sahifadagi asosiy oq karta. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <section
            className={cn(
                // Kompas kartasi (DESIGN.md): radius 16px, padding 24px, yupqa qirra.
                'rounded-2xl border border-border-base bg-surface-card/90 p-6',
                className
            )}
        >
            {children}
        </section>
    )
}
