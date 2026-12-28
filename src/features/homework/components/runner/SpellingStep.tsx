import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { inputClasses } from '@/shared/ui'
import type { StudentVocabWord } from '@/shared/types'
import { graphemes, matchesWord } from '../../lib/normalize'
import { translationFor, vocabKey } from '../../lib/vocabSteps'

/**
 * Tarjimaga qarab so'zni yozish. Kataklar so'zning uzunligini ko'rsatadi (bo'sh joy
 * va chiziqcha o'z joyida) va yozilgan harflar bilan to'lib boradi.
 */
export function SpellingStep({ word, answers, onAnswers }: {
    word: StudentVocabWord
    answers: Record<string, string>
    onAnswers: (values: Record<string, string>) => void
}) {
    const { t, locale } = useT()
    const key = vocabKey(word.id, 'SPELLING')
    const typed = answers[`${key}|input`] ?? ''
    const target = graphemes(word.word)
    const letters = graphemes(typed.replace(/[\s-]/g, ''))
    let cursor = 0

    return (
        <div className="text-center">
            <p className="text-sm text-fg-muted">{t('hw.do.spell')}</p>
            <p className="mt-1 font-display text-3xl font-semibold text-fg">{translationFor(word, locale)}</p>
            <div aria-hidden className="mt-5 flex flex-wrap justify-center gap-1">
                {target.map((ch, i) => {
                    if (ch === ' ') return <span key={i} className="w-4" />
                    if (ch === '-') return <span key={i} className="self-end px-0.5 text-xl text-fg-muted">-</span>
                    const letter = letters[cursor++]
                    return (
                        <span key={i} className={cn('grid h-11 w-9 place-items-center rounded-md border-b-2 font-mono text-xl',
                            letter ? 'border-accent bg-accent-soft text-accent-fg' : 'border-border-strong bg-surface-muted')}>
                            {letter ?? ''}
                        </span>
                    )
                })}
            </div>
            <input aria-label={t('hw.do.spellInput')} value={typed} autoComplete="off" autoCapitalize="off" spellCheck={false}
                autoFocus
                onChange={(e) => {
                    const value = e.target.value
                    onAnswers({ [`${key}|input`]: value, [key]: value.trim() ? String(matchesWord(value, word.word, word.acceptedAlternative)) : '' })
                }}
                className={cn(inputClasses, 'mx-auto mt-5 max-w-sm text-center text-lg')} />
        </div>
    )
}
