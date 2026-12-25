import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib'
import { cardClasses, text } from './themeClasses'

/** shadcn/ui `card` — ranglar va oraliqlar loyiha tokenlarida. */
export function Card({ className, ...props }: ComponentProps<'section'>) {
    return (
        <section
            data-slot="card"
            className={cn('flex flex-col gap-4', cardClasses, className)}
            {...props}
        />
    )
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
    return <div data-slot="card-header" className={cn('flex flex-col gap-1', className)} {...props} />
}

export function CardTitle({ className, ...props }: ComponentProps<'h2'>) {
    return <h2 data-slot="card-title" className={cn(text.title, className)} {...props} />
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
    return <p data-slot="card-description" className={cn(text.caption, className)} {...props} />
}
