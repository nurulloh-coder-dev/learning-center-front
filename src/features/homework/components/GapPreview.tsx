import { useT } from '@/shared/i18n'
import { previewLines } from '../lib/gapSyntax'

/** O'quvchi ko'radigan ko'rinishga yaqin: bo'shliq raqami va to'g'ri javob bilan. */
export function GapPreview({ text }: { text: string }) {
    const { t } = useT()
    const lines = previewLines(text)
    if (!text.trim()) return null
    return (
        <div aria-label={t('hw.gap.preview')} className="rounded-lg border border-border-base bg-surface-card p-3 text-sm leading-8 text-fg">
            <p className="mb-1 text-xs font-semibold tracking-wide text-fg-faint uppercase">{t('hw.gap.preview')}</p>
            {lines.map((parts, i) => (
                <p key={i}>
                    {parts.map((part, j) =>
                        part.kind === 'text' ? (
                            <span key={j}>{part.value}</span>
                        ) : part.gap.kind === 'TEXT' ? (
                            <span key={j} className="mx-0.5 inline-flex items-baseline gap-1 rounded-md border-b-2 border-accent bg-accent-soft px-1.5 leading-6">
                                <sup className="text-[10px] text-fg-faint">{part.number}</sup>
                                <span className="font-semibold text-accent-fg">{part.gap.answer}</span>
                            </span>
                        ) : (
                            <span key={j} className="mx-0.5 inline-flex items-baseline gap-1 rounded-md border border-amber bg-amber-soft px-1.5 leading-6">
                                <sup className="text-[10px] text-fg-faint">{part.number}</sup>
                                {part.gap.options.map((o, k) => (
                                    <span key={k} className={o === part.gap.answer ? 'font-semibold text-success-fg' : 'text-fg-muted'}>
                                        {k > 0 && <span className="text-fg-faint"> / </span>}
                                        {o}
                                    </span>
                                ))}
                            </span>
                        ),
                    )}
                </p>
            ))}
        </div>
    )
}
