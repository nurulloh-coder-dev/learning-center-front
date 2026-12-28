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

export function GapHighlighter({ model, selected, label, placeholder, textareaRef, invalid, onText, onCaret }: {
    model: ComposerModel
    selected: number | null
    label: string
    placeholder: string
    textareaRef: Ref<HTMLTextAreaElement>
    invalid: boolean
    onText: (plain: string) => void
    onCaret: (start: number, end: number) => void
}) {
    return (
        <div className={cn('relative rounded-lg border bg-surface-card focus-within:ring-2 focus-within:ring-accent/30',
            invalid ? 'border-danger' : 'border-border-strong focus-within:border-accent')}>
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
                className={cn(LAYER, 'absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent text-fg caret-fg outline-none placeholder:text-fg-faint')} />
        </div>
    )
}
