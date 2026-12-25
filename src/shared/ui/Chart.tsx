import type { ComponentProps } from 'react'
import { ResponsiveContainer } from 'recharts'
import { cn } from '@/shared/lib'

interface ChartContainerProps extends Omit<ComponentProps<'div'>, 'children'> {
    children: ComponentProps<typeof ResponsiveContainer>['children']
}

/**
 * shadcn/ui `chart` konteyneri. Recharts o'z ranglarini SVG atributida beradi;
 * bu klasslar ularni tokenlarga almashtiradi — tema o'zgarsa grafik ham
 * JS'siz qayta bo'yaladi.
 *
 * `shared/ui/index.ts` da YO'Q: recharts og'ir, uni faqat grafikli sahifa yuklasin.
 */
export function ChartContainer({ className, children, ...props }: ChartContainerProps) {
    return (
        <div
            data-slot="chart"
            className={cn(
                'w-full text-xs',
                '[&_.recharts-cartesian-axis-tick-value]:fill-fg-muted',
                '[&_.recharts-cartesian-grid_line]:stroke-border-base',
                '[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border-strong',
                '[&_.recharts-surface]:outline-hidden',
                className
            )}
            {...props}
        >
            <ResponsiveContainer width="100%" height="100%">
                {children}
            </ResponsiveContainer>
        </div>
    )
}

/** Grafik ustidagi kichik oyna. */
export function ChartTooltipCard({ className, ...props }: ComponentProps<'div'>) {
    return (
        <div
            className={cn(
                'rounded-xl border border-border-base bg-surface-card px-4 py-2 text-xs text-fg-muted shadow-[var(--shadow-pop)]',
                className
            )}
            {...props}
        />
    )
}
