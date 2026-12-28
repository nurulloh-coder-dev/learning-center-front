import type { StudentVocabWord } from '@/shared/types'
import type { VocabStep } from '../../lib/vocabSteps'
import { ImageChoiceStep } from './ImageChoiceStep'
import { MatchingStep } from './MatchingStep'
import { PronunciationStep } from './PronunciationStep'
import { SpellingStep } from './SpellingStep'

/** Lug'at qadamini mashq turiga qarab chizadi. `key` — qadam almashsa holat yangidan boshlansin. */
export function VocabStepView({ step, items, lang, answers, onAnswers }: {
    step: VocabStep
    items: StudentVocabWord[]
    lang: string
    answers: Record<string, string>
    onAnswers: (values: Record<string, string>) => void
}) {
    if (step.exercise === 'MATCHING') return <MatchingStep words={step.words} answers={answers} onAnswers={onAnswers} />
    if (step.exercise === 'IMAGE_CHOICE') return <ImageChoiceStep word={step.word} items={items} answers={answers} onAnswers={onAnswers} />
    if (step.exercise === 'SPELLING') return <SpellingStep word={step.word} answers={answers} onAnswers={onAnswers} />
    return <PronunciationStep word={step.word} lang={lang} answers={answers} onAnswers={onAnswers} />
}
