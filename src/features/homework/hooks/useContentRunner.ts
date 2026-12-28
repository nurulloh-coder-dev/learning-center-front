import { useMemo, useState } from 'react'
import type { StudentContent } from '@/shared/types'
import { buildAnswers, unansweredCount } from '../lib/attemptPayload'
import { stepKeys, vocabSteps } from '../lib/vocabSteps'

/**
 * Bitta bo'limni bajarish holati: qaysi sahifa, berilgan javoblar. Javoblar faqat
 * shu yerda turadi — "Orqaga" bosilsa yo'qolmaydi, server esa oxirida bitta so'rov oladi.
 *
 * `answers` da yordamchi kalitlar ham bo'ladi (masalan `v1:SPELLING|input` — yozilgan
 * matn): yuborishda `buildAnswers` faqat bo'limning haqiqiy kalitlarini oladi.
 */
export function useContentRunner(content: StudentContent) {
    const [step, setStep] = useState(0)
    const [answers, setAnswers] = useState<Record<string, string>>({})

    const steps = useMemo(
        () => (content.type === 'VOCAB_PACK' ? vocabSteps(content.items, content.withImage) : null),
        [content],
    )
    const total = content.type === 'VOCAB_PACK' ? (steps?.length ?? 0) : content.pages.length
    const isLast = step >= total - 1

    const setAnswer = (key: string, value: string) => setAnswers((prev) => ({ ...prev, [key]: value }))
    const setMany = (values: Record<string, string>) => setAnswers((prev) => ({ ...prev, ...values }))

    // Lug'atda har mashqqa javob berilishi shart (spec): joriy qadam to'lmaguncha "Keyingi" yopiq.
    const stepDone = steps ? stepKeys(steps[step]).every((k) => answers[k] === 'true' || answers[k] === 'false') : true

    return {
        step,
        total,
        isLast,
        steps,
        answers,
        setAnswer,
        setMany,
        stepDone,
        unanswered: unansweredCount(content, answers),
        payload: () => buildAnswers(content, answers),
        next: () => setStep((s) => Math.min(s + 1, total - 1)),
        back: () => setStep((s) => Math.max(s - 1, 0)),
        restart: () => {
            setStep(0)
            setAnswers({})
        },
    }
}
