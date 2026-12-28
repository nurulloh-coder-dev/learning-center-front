import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { ComposerModel } from '../lib/gapComposer'

/** Matn ostidagi bo'shliqlar ro'yxati: raqami, javobi, tanlovda boshqa variantlar. Bosilsa — o'sha so'zga o'tadi. */
export function GapList({ model, selected, onPick }: { model: ComposerModel; selected: number | null; onPick: (start: number) => void }) {
    const { t } = useT()
    const gaps = [...model.gaps].sort((a, b) => a.start - b.start)
    if (gaps.length === 0) return null
    return (
        <ul className="mt-2 flex flex-wrap gap-1.5">
            {gaps.map((g, i) => {
                const answer = model.plain.slice(g.start, g.end)
                const choice = g.kind === 'CHOICE'
                return (
                    <li key={g.start}>
                        <button type="button" onClick={() => onPick(g.start)} aria-pressed={selected === g.start}
                            aria-label={t(choice ? 'hw.gap.chipChoice' : 'hw.gap.chipTyped', { n: i + 1, word: answer })}
                            className={cn('inline-flex items-baseline gap-1 rounded-md border px-2 py-0.5 text-sm',
                                choice ? 'border-amber bg-amber-soft' : 'border-accent bg-accent-soft',
                                selected === g.start && 'ring-2 ring-accent')}>
                            <sup className="text-[10px] text-fg-faint">{i + 1}</sup>
                            <span className={cn('font-semibold', choice ? 'text-amber-fg' : 'text-accent-fg')}>{answer}</span>
                            {choice && g.wrong.filter(Boolean).map((w, k) => (
                                <span key={k} className="text-fg-muted"><span className="text-fg-faint">/ </span>{w}</span>
                            ))}
                        </button>
                    </li>
                )
            })}
        </ul>
    )
}
