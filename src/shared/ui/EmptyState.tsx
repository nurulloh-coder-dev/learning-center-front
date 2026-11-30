/** "Hech narsa yo'q" holati — jadval/ro'yxat bo'sh bo'lganda. */
import { Button } from './Button'

export function EmptyState({
    title,
    description,
    onClear,
    clearLabel,
}: {
    title: string
    description?: string
    onClear?: () => void
    clearLabel?: string
}) {
    return (
        // Kartasiz: punktirli ramka va soya o'rniga faqat markazdagi matn.
        <div className="px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-fg">{title}</p>
            {description && <p className="mt-1.5 text-sm text-fg-muted">{description}</p>}
            {onClear && (
                <div className="mt-4">
                    <Button size="sm" onClick={onClear}>
                        {clearLabel ?? 'Filtrni tozalash'}
                    </Button>
                </div>
            )}
        </div>
    )
}
