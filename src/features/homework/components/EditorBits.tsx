import type { ComponentProps, ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { ArrowDownIcon, ArrowUpIcon, IconButton, inputClasses, TrashIcon } from '@/shared/ui'

/** Uy vazifasi tahrirlagichining kichik bo'laklari — faqat shu bo'limda ishlatiladi. */

export function TextArea({ className, ...props }: ComponentProps<'textarea'>) {
    return <textarea className={cn(inputClasses, 'min-h-24 py-2 leading-relaxed', className)} {...props} />
}

export function Toggle({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
    return (
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-fg">
            <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4 cursor-pointer" />
            {children}
        </label>
    )
}

/** Ro'yxat elementi yonidagi ↑ ↓ 🗑 tugmalari. `name` — ekran o'quvchisi uchun ("2-savol"). */
export function RowControls({
    name,
    index,
    count,
    onMove,
    onRemove,
}: {
    name: string
    index: number
    count: number
    onMove: (delta: -1 | 1) => void
    onRemove?: () => void
}) {
    const { t } = useT()
    return (
        <div className="flex shrink-0 items-center gap-0.5">
            <IconButton label={t('hw.moveUp', { name })} disabled={index === 0} onClick={() => onMove(-1)}>
                <ArrowUpIcon />
            </IconButton>
            <IconButton label={t('hw.moveDown', { name })} disabled={index === count - 1} onClick={() => onMove(1)}>
                <ArrowDownIcon />
            </IconButton>
            {onRemove && (
                <IconButton label={t('hw.remove', { name })} tone="danger" onClick={onRemove}>
                    <TrashIcon />
                </IconButton>
            )}
        </div>
    )
}

export function FieldError({ children }: { children: ReactNode }) {
    return <p className="mt-1 text-xs font-medium text-danger-fg">{children}</p>
}

/** "+ Qo'shish" — ro'yxat oxiridagi keng, chiziqli tugma. */
export function AddRowButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="w-full rounded-lg border border-dashed border-border-strong px-3 py-2.5 text-sm font-medium text-fg-muted transition-colors hover:border-accent hover:bg-surface-hover hover:text-accent"
        >
            + {children}
        </button>
    )
}
