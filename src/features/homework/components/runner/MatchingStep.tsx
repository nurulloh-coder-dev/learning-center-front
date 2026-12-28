import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { StudentVocabWord } from '@/shared/types'
import { shuffle, translationFor, vocabKey } from '../../lib/vocabSteps'

const PAIR_COLORS = ['bg-accent-soft border-accent', 'bg-purple-soft border-purple', 'bg-amber-soft border-amber',
    'bg-success-soft border-success', 'bg-steel-soft border-steel']

/** Juftlash: chapda so'zlar, o'ngda tarjimalar. So'zni, keyin tarjimani bosing; juftni bosish uni ajratadi. */
export function MatchingStep({ words, answers, onAnswers }: {
    words: StudentVocabWord[]
    answers: Record<string, string>
    onAnswers: (values: Record<string, string>) => void
}) {
    const { t, locale } = useT()
    const [right] = useState(() => shuffle(words))
    const [active, setActive] = useState<string | null>(null)
    const pairOf = (wordId: string) => answers[`${vocabKey(wordId, 'MATCHING')}|input`] || null
    const pairs = words.map((w) => ({ word: w.id, translation: pairOf(w.id) }))
    const colorOf = (wordId: string) => PAIR_COLORS[words.findIndex((w) => w.id === wordId) % PAIR_COLORS.length]

    function link(wordId: string, translationId: string) {
        const key = vocabKey(wordId, 'MATCHING')
        const values: Record<string, string> = { [key]: String(wordId === translationId), [`${key}|input`]: translationId }
        // Bu tarjima boshqa so'zga ulangan bo'lsa, o'sha juft bo'shaydi.
        for (const p of pairs) {
            if (p.translation === translationId && p.word !== wordId) {
                const other = vocabKey(p.word, 'MATCHING')
                values[other] = ''
                values[`${other}|input`] = ''
            }
        }
        onAnswers(values)
        setActive(null)
    }

    function unlink(wordId: string) {
        const key = vocabKey(wordId, 'MATCHING')
        onAnswers({ [key]: '', [`${key}|input`]: '' })
    }

    return (
        <div>
            <p className="mb-4 text-center text-sm text-fg-muted">{t('hw.do.match')}</p>
            <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
                <ul className="space-y-2">
                    {words.map((w) => {
                        const paired = pairOf(w.id)
                        return (
                            <li key={w.id}>
                                <button type="button" aria-pressed={active === w.id}
                                    onClick={() => (paired ? unlink(w.id) : setActive(active === w.id ? null : w.id))}
                                    className={cn('min-h-12 w-full rounded-lg border-2 px-3 py-2 text-left font-semibold text-fg transition-colors',
                                        paired ? colorOf(w.id) : active === w.id ? 'border-accent bg-surface-hover' : 'border-border-base bg-surface-card hover:bg-surface-hover')}>
                                    {w.word}
                                </button>
                            </li>
                        )
                    })}
                </ul>
                <ul className="space-y-2">
                    {right.map((w) => {
                        const owner = pairs.find((p) => p.translation === w.id)?.word
                        return (
                            <li key={w.id}>
                                <button type="button" disabled={!active && !owner}
                                    onClick={() => (active ? link(active, w.id) : owner && unlink(owner))}
                                    className={cn('min-h-12 w-full rounded-lg border-2 px-3 py-2 text-left text-fg transition-colors disabled:cursor-default',
                                        owner ? colorOf(owner) : 'border-border-base bg-surface-card enabled:hover:bg-surface-hover')}>
                                    {translationFor(w, locale) || '—'}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}
