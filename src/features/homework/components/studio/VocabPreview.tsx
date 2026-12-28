import { useState, type ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { ContentDraft } from '../../lib/contentDraft'
import { toVocabWord } from '../../lib/previewView'
import { exercisesFor, MATCH_CHUNK, type VocabExercise, type VocabStep } from '../../lib/vocabSteps'
import { VocabStepView } from '../runner/VocabStepView'

type VocabDraft = Extract<ContentDraft, { type: 'VOCAB_PACK' }>

/**
 * Lug'atda bitta so'z o'quvchiga bir necha mashqda chiqadi — tepadagi tugmalar bilan
 * har birini ko'rish mumkin. Juftlashda shu so'z tushadigan beshlik ko'rsatiladi.
 */
export function VocabPreview({ draft, itemKey, hint, answers, onAnswers }: {
    draft: VocabDraft
    itemKey: string
    hint: ReactNode
    answers: Record<string, string>
    onAnswers: (values: Record<string, string>) => void
}) {
    const { t, locale } = useT()
    const exercises = exercisesFor(draft.withImage)
    const [picked, setPicked] = useState<VocabExercise>(exercises[0])
    const exercise = exercises.includes(picked) ? picked : exercises[0]

    const items = draft.items.filter((i) => i.word.trim()).map(toVocabWord)
    const index = draft.items.findIndex((i) => i.key === itemKey)
    const word = items.find((w) => w.id === itemKey)
    if (!word) return hint

    const position = items.indexOf(word)
    const chunkStart = Math.floor(position / MATCH_CHUNK) * MATCH_CHUNK
    const step: VocabStep = exercise === 'MATCHING'
        ? { exercise, words: items.slice(chunkStart, chunkStart + MATCH_CHUNK) }
        : { exercise, word }

    return (
        <div>
            <div role="group" aria-label={t('hw.studio.exercise')} className="mb-4 flex flex-wrap gap-1.5">
                {exercises.map((e) => (
                    <button key={e} type="button" aria-pressed={e === exercise} onClick={() => setPicked(e)}
                        className={cn('rounded-full border px-3 py-1 text-xs font-medium',
                            e === exercise ? 'border-accent bg-accent-soft text-accent-fg' : 'border-border-strong text-fg-muted hover:bg-surface-hover')}>
                        {t(`hw.exercise.${e}`)}
                    </button>
                ))}
            </div>
            <VocabStepView key={`${exercise}:${index}`} step={step} items={items} lang={locale} answers={answers} onAnswers={onAnswers} />
        </div>
    )
}
