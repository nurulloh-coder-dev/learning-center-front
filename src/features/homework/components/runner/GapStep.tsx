import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { StudentGapPage } from '@/shared/types'
import { splitStudentText } from '../../lib/gapSyntax'

/**
 * Bo'shliqli matn. Yoziladigan bo'shliq — input, tanlanadigani — ro'yxat.
 * So'zlar banki bo'lsa: so'z bosilsa fokusdagi (yoki birinchi bo'sh) joyga tushadi,
 * ishlatilgani xira bo'ladi, to'ldirilgan joy yonidagi ✕ so'zni qaytaradi.
 */
export function GapStep({ page, answers, onAnswer }: {
    page: StudentGapPage
    answers: Record<string, string>
    onAnswer: (key: string, value: string) => void
}) {
    const { t } = useT()
    const [focused, setFocused] = useState<number | null>(null)
    const key = (index: number) => `${page.id}:${index}`
    const textGaps = page.gaps.filter((g) => g.type === 'TEXT')
    const lines = splitStudentText(page.text)

    // Bankdagi so'z necha marta ishlatilgan — bir xil so'z ikki marta kelishi mumkin.
    const used = new Map<string, number>()
    for (const g of textGaps) {
        const v = answers[key(g.index)]
        if (v) used.set(v, (used.get(v) ?? 0) + 1)
    }
    const bankLeft = (() => {
        const counter = new Map(used)
        return (page.wordBank ?? []).map((word) => {
            const n = counter.get(word) ?? 0
            if (n > 0) counter.set(word, n - 1)
            return { word, usedUp: n > 0 }
        })
    })()

    function placeChip(word: string) {
        const target =
            focused !== null && textGaps.some((g) => g.index === focused)
                ? focused
                : textGaps.find((g) => !answers[key(g.index)])?.index
        if (target === undefined) return
        onAnswer(key(target), word)
    }

    return (
        <div className="space-y-4">
            {page.imageUrl && <img src={page.imageUrl} alt="" className="max-h-72 w-full rounded-lg border border-border-base object-contain" />}
            <div className="space-y-2 text-[17px] leading-10 text-fg">
                {lines.map((parts, li) => (
                    <p key={li}>
                        {parts.map((part, pi) => {
                            if (part.kind === 'text') return <span key={pi}>{part.value}</span>
                            const gap = page.gaps.find((g) => g.index === part.index)
                            const value = answers[key(part.index)] ?? ''
                            const label = t('hw.do.gapN', { n: part.index + 1 })
                            if (gap?.type === 'CHOICE') {
                                return (
                                    <select key={pi} aria-label={label} value={value} onChange={(e) => onAnswer(key(part.index), e.target.value)}
                                        className={cn('mx-1 h-9 rounded-md border bg-surface-card px-2 text-[15px] align-middle',
                                            value ? 'border-accent text-accent-fg' : 'border-dashed border-border-strong text-fg-faint')}>
                                        <option value="">…</option>
                                        {gap.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                                    </select>
                                )
                            }
                            return (
                                <span key={pi} className="relative mx-1 inline-block align-middle">
                                    <input aria-label={label} value={value} autoComplete="off" spellCheck={false}
                                        onFocus={() => setFocused(part.index)}
                                        onChange={(e) => onAnswer(key(part.index), e.target.value)}
                                        className={cn('h-9 w-32 rounded-md border-b-2 bg-surface-muted px-2 text-center text-[15px] focus:outline-none',
                                            value ? 'border-accent text-accent-fg' : 'border-border-strong',
                                            focused === part.index && 'ring-2 ring-accent/30')} />
                                    {value && page.wordBank && (
                                        <button type="button" aria-label={t('hw.do.returnWord', { word: value })}
                                            onClick={() => onAnswer(key(part.index), '')}
                                            className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-fg-muted text-[10px] text-fg-inverted">
                                            ✕
                                        </button>
                                    )}
                                </span>
                            )
                        })}
                    </p>
                ))}
            </div>
            {page.wordBank && (
                <div className="rounded-lg border border-border-base bg-surface-muted p-3">
                    <p className="mb-2 text-xs font-semibold tracking-wide text-fg-faint uppercase">{t('hw.do.wordBank')}</p>
                    <div className="flex flex-wrap gap-2">
                        {bankLeft.map(({ word, usedUp }, i) => (
                            <button key={`${word}-${i}`} type="button" disabled={usedUp} onClick={() => placeChip(word)}
                                className={cn('min-h-10 rounded-full border px-4 text-[15px] font-medium transition-colors',
                                    usedUp ? 'border-border-base text-fg-faint line-through opacity-50' : 'border-accent bg-surface-card text-accent-fg hover:bg-accent-soft')}>
                                {word}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
