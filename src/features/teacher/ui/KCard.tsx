import type { ReactNode } from 'react'
import { cn } from '@/shared/lib'
import { k } from './kompasClasses'

interface KCardProps {
    title?: ReactNode
    /** Sarlavha qatorining o'ng tomoni (masalan, filtr). */
    aside?: ReactNode
    hover?: boolean
    className?: string
    children: ReactNode
}

export function KCard({ title, aside, hover = false, className, children }: KCardProps) {
    return (
        <article className={cn(k.card, k.cardPad, hover && k.cardHover, className)}>
            {(title || aside) && (
                <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    {title && <h2 className={k.h2}>{title}</h2>}
                    {aside}
                </header>
            )}
            {children}
        </article>
    )
}
