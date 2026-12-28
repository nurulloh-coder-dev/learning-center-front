import type { StudentContent } from '@/shared/types'
import { exercisesFor, vocabKey } from './vocabSteps'

/**
 * Bo'lim kalitlarining TO'LIQ ro'yxati. Yuborilmagan kalit backendda "xato" deb
 * hisoblanadi — shuning uchun javob berilmagani ham bo'sh qiymat bilan yuboriladi.
 */
export function contentKeys(content: StudentContent): string[] {
    if (content.type === 'VOCAB_PACK') {
        return content.items.flatMap((item) => exercisesFor(content.withImage).map((ex) => vocabKey(item.id, ex)))
    }
    if (content.type === 'MULTIPLE_CHOICE') return content.pages.flatMap((p) => p.questions.map((q) => q.id))
    return content.pages.flatMap((p) => p.gaps.map((g) => `${p.id}:${g.index}`))
}

/**
 * `POST /attempt` uchun `answers`. Qiymatlar doim satr: lug'atda "true"/"false",
 * testda variantning asl o'rni ("2"), bo'shliqda yozilgan yoki tanlangan matn.
 */
export function buildAnswers(content: StudentContent, answers: Record<string, string>): Record<string, string> {
    const out: Record<string, string> = {}
    for (const key of contentKeys(content)) {
        const value = answers[key]
        out[key] = content.type === 'VOCAB_PACK' ? (value === 'true' ? 'true' : 'false') : (value ?? '')
    }
    return out
}

export function unansweredCount(content: StudentContent, answers: Record<string, string>): number {
    return contentKeys(content).filter((key) => !(answers[key] ?? '').trim()).length
}
