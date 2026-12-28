import type { Ref } from 'react'
import { cn } from '@/shared/lib'
import type { ComposerModel } from '../lib/gapComposer'
import { segments } from '../lib/gapComposer'

/**
 * Doim yoziladigan matn maydoni, bo'shliq so'zlari uning ichida rangli fon bilan.
 *
 * Ikki qatlam: orqada matnning nusxasi (harflari ko'rinmas, faqat bo'shliq foni), ustida
 * shaffof `textarea`. Ikkalasi bir xil shrift, chekka va qator ko'chishiga ega — fon aynan
 * so'z ostiga tushadi. Balandlikni orqadagi nusxa beradi (textarea `absolute inset-0`),
 * shuning uchun ichki aylantirish yo'q va inline `style` kerak emas.
 */
const LAYER = 'px-3 py-2 font-body text-[15px] leading-8 break-words whitespace-pre-wrap'

export function GapHighlighter({ model, selected, label, placeholder, textareaRef, invalid, picking, onText, onCaret, onPick, onCancel }: {
    model: ComposerModel
    selected: number | null
    label: string
    placeholder: string
    textareaRef: Ref<HTMLTextAreaElement>
    invalid: boolean
    /** Bo'shliq tugmasi bosilgan: keyingi bosilgan so'z bo'shliq bo'ladi. */
    picking: boolean
    onText: (plain: string) => void
    onCaret: (start: number, end: number) => void
    onPick: (start: number, end: number) => void
    onCancel: () => void
}) {
    return (
        <div className={cn('relative rounded-lg border bg-surface-card',
            picking ? 'border-accent ring-2 ring-accent/30'
                : invalid ? 'border-danger focus-within:ring-2 focus-within:ring-accent/30'
                : 'border-border-strong focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30')}>
            <div aria-hidden className={cn(LAYER, 'min-h-28 text-transparent')}>
                {segments(model).map((part, i) =>
                    part.kind === 'gap' ? (
                        <mark key={i} className={cn('rounded-sm text-transparent',
                            part.gap.kind === 'CHOICE' ? 'bg-amber-soft ring-1 ring-amber' : 'bg-accent-soft ring-1 ring-accent',
                            selected === part.gap.start && 'ring-2')}>
                            {part.answer}
                        </mark>
                    ) : (
                        <span key={i}>{part.value}</span>
                    ),
                )}
                {/* Oxirgi bo'sh qator ham balandlikka kirsin. */}
                {'\u200b'}
            </div>
            <textarea ref={textareaRef} aria-label={label} aria-invalid={invalid} placeholder={placeholder} value={model.plain}
                spellCheck={false}
                onChange={(e) => onText(e.target.value)}
                onSelect={(e) => onCaret(e.currentTarget.selectionStart, e.currentTarget.selectionEnd)}
                // Bosish tugagach kursor so'z ichida turadi — tanlash rejimida o'sha so'z olinadi.
                onClick={(e) => picking && onPick(e.currentTarget.selectionStart, e.currentTarget.selectionEnd)}
                onKeyDown={(e) => picking && e.key === 'Escape' && onCancel()}
                className={cn(LAYER, 'absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent text-fg caret-fg outline-none placeholder:text-fg-faint',
                    picking && 'cursor-pointer')} />
        </div>
    )
}
