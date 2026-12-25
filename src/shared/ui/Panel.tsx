import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'
import { cardClasses } from './themeClasses'

/** Sahifaning bir bo'limi — `Card` ko'rinishida, ichki joylashuvi chaqiruvchida. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
    return <section className={cn(cardClasses, className)}>{children}</section>
}
