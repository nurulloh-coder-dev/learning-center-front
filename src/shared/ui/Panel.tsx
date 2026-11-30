import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'

/**
 * Sahifaning bir bo'limi — KARTASIZ (o'qituvchi `DESIGN.md` → "Ierarxiya").
 *
 * Ramka, fon va ichki padding yo'q: bo'limlar bo'sh joy va ustidagi yupqa
 * chiziq bilan ajraladi. Ota elementdagi birinchi bo'limda chiziq yo'q —
 * sahifa sarlavhasining ostida ikkinchi chiziq ortiqcha.
 */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <section
            className={cn(
                'border-t border-border-base pt-6 first:border-t-0 first:pt-0',
                className
            )}
        >
            {children}
        </section>
    )
}
