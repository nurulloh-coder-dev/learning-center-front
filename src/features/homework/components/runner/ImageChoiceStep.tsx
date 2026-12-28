import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { StudentVocabWord } from '@/shared/types'
import { imageChoices, vocabKey } from '../../lib/vocabSteps'

/** So'zga mos rasmni tanlash: so'zning o'z rasmi va to'plamdagi boshqa rasmlar. */
export function ImageChoiceStep({ word, items, answers, onAnswers }: {
    word: StudentVocabWord
    items: StudentVocabWord[]
    answers: Record<string, string>
    onAnswers: (values: Record<string, string>) => void
}) {
    const { t } = useT()
    const [choices] = useState(() => imageChoices(items, word))
    const key = vocabKey(word.id, 'IMAGE_CHOICE')
    const picked = answers[`${key}|input`]

    return (
        <div className="text-center">
            <p className="text-sm text-fg-muted">{t('hw.do.pickImage')}</p>
            <p className="mt-1 font-display text-3xl font-semibold text-fg">{word.word}</p>
            {word.transcript && <p className="mt-1 font-mono text-sm text-fg-muted">[{word.transcript}]</p>}
            <div className="mx-auto mt-5 grid max-w-md grid-cols-2 gap-3">
                {choices.map((c, i) => (
                    <button key={c.id} type="button" aria-pressed={picked === c.id} aria-label={t('hw.do.imageN', { n: i + 1 })}
                        onClick={() => onAnswers({ [key]: String(c.id === word.id), [`${key}|input`]: c.id })}
                        className={cn('aspect-square overflow-hidden rounded-card border-2 bg-surface-card transition-all',
                            picked === c.id ? 'border-accent ring-4 ring-accent/25' : 'border-border-base hover:border-border-strong')}>
                        {c.imageUrl && <img src={c.imageUrl} alt="" className="size-full object-cover" />}
                    </button>
                ))}
            </div>
        </div>
    )
}
