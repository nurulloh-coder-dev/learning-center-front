import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { Segment } from '../lib/gapComposer'

/**
 * Matn so'zlarga bo'lingan holda: tanlash rejimida so'z bosilsa bo'shliqqa aylanadi;
 * bo'shliq — rangli yorliq (yoziladigani ko'k, tanlanadigani sariq), bosilsa sozlanadi.
 */
export function GapWordView({ parts, picking, selected, onWord, onGap }: {
    parts: Segment[]
    picking: boolean
    selected: number | null
    onWord: (start: number, end: number) => void
    onGap: (start: number) => void
}) {
    const { t } = useT()
    return (
        <div className={cn('rounded-lg border bg-surface-card p-3 text-[15px] leading-9 whitespace-pre-wrap text-fg',
            picking ? 'border-accent ring-2 ring-accent/20' : 'border-border-strong')}>
            {parts.map((part, i) => {
                if (part.kind === 'text') return <span key={i}>{part.value}</span>
                if (part.kind === 'word') {
                    return picking ? (
                        <button key={i} type="button" onClick={() => onWord(part.start, part.end)}
                            className="rounded px-0.5 underline decoration-accent/40 decoration-dotted underline-offset-4 hover:bg-accent-soft hover:text-accent-fg">
                            {part.value}
                        </button>
                    ) : <span key={i}>{part.value}</span>
                }
                const choice = part.gap.kind === 'CHOICE'
                return (
                    <button key={i} type="button" onClick={() => onGap(part.gap.start)} aria-pressed={selected === part.gap.start}
                        aria-label={t(choice ? 'hw.gap.chipChoice' : 'hw.gap.chipTyped', { n: part.index + 1, word: part.answer })}
                        className={cn('mx-0.5 inline-flex items-baseline gap-1 rounded-md border px-1.5 leading-7',
                            choice ? 'border-amber bg-amber-soft' : 'border-accent bg-accent-soft',
                            selected === part.gap.start && 'ring-2 ring-accent')}>
                        <sup className="text-[10px] text-fg-faint">{part.index + 1}</sup>
                        <span className={cn('font-semibold', choice ? 'text-amber-fg' : 'text-accent-fg')}>{part.answer}</span>
                        {choice && part.gap.wrong.filter(Boolean).map((w, k) => (
                            <span key={k} className="text-fg-muted"><span className="text-fg-faint">/ </span>{w}</span>
                        ))}
                    </button>
                )
            })}
        </div>
    )
}
