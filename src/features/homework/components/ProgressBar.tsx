import { cn } from '@/shared/lib'

/**
 * Tabiiy `<progress>` — kengligi qiymatdan o'zi chiziladi, inline `style` kerak emas
 * (9-qoida). Ko'rinishi brauzer psevdo-elementlari orqali.
 */
export function ProgressBar({ value, label, tone = 'accent', className }: {
    value: number
    label: string
    tone?: 'accent' | 'success'
    className?: string
}) {
    return (
        <progress value={value} max={100} aria-label={label}
            className={cn('block h-2 w-full appearance-none overflow-hidden rounded-full bg-surface-muted',
                '[&::-webkit-progress-bar]:bg-surface-muted',
                tone === 'success'
                    ? '[&::-moz-progress-bar]:bg-success [&::-webkit-progress-value]:bg-success'
                    : '[&::-moz-progress-bar]:bg-accent [&::-webkit-progress-value]:bg-accent',
                '[&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:transition-[width]',
                className)} />
    )
}
