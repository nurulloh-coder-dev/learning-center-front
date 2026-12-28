import type { StudentVocabWord } from '@/shared/types'

/**
 * Lug'at mashqlari. Tartib — "mashq bo'yicha": avval hamma so'zga rasm tanlash,
 * keyin yozish, keyin juftlash, oxirida talaffuz. Bitta mashq turida qolish
 * o'quvchiga oson: har qadamda qoida o'zgarib turmaydi.
 */
export type VocabExercise = 'IMAGE_CHOICE' | 'SPELLING' | 'MATCHING' | 'PRONUNCIATION'

export type VocabStep =
    | { exercise: 'IMAGE_CHOICE' | 'SPELLING' | 'PRONUNCIATION'; word: StudentVocabWord }
    | { exercise: 'MATCHING'; words: StudentVocabWord[] }

/** Juftlashda bir ekranda shuncha so'z — telefonda ikki ustun sig'adi. */
export const MATCH_CHUNK = 5

export function exercisesFor(withImage: boolean): VocabExercise[] {
    return withImage ? ['IMAGE_CHOICE', 'SPELLING', 'MATCHING', 'PRONUNCIATION'] : ['SPELLING', 'MATCHING', 'PRONUNCIATION']
}

export function vocabSteps(items: StudentVocabWord[], withImage: boolean): VocabStep[] {
    const steps: VocabStep[] = []
    for (const exercise of exercisesFor(withImage)) {
        if (exercise === 'MATCHING') {
            for (let i = 0; i < items.length; i += MATCH_CHUNK) steps.push({ exercise, words: items.slice(i, i + MATCH_CHUNK) })
        } else {
            for (const word of items) steps.push({ exercise, word })
        }
    }
    return steps
}

export const vocabKey = (itemId: string, exercise: VocabExercise) => `${itemId}:${exercise}`

/** Shu qadamdagi javob kalitlari — qadam to'liq javob berilganini tekshirish uchun. */
export function stepKeys(step: VocabStep): string[] {
    return step.exercise === 'MATCHING'
        ? step.words.map((w) => vocabKey(w.id, 'MATCHING'))
        : [vocabKey(step.word.id, step.exercise)]
}

/** Fisher–Yates; `random` testda almashtiriladi. */
export function shuffle<T>(list: T[], random: () => number = Math.random): T[] {
    const next = [...list]
    for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1))
        ;[next[i], next[j]] = [next[j], next[i]]
    }
    return next
}

/** So'zning o'z rasmi va to'plamdan yana 3 tagacha boshqa rasm, aralashtirilgan. */
export function imageChoices(items: StudentVocabWord[], word: StudentVocabWord, random?: () => number): StudentVocabWord[] {
    const others = shuffle(items.filter((i) => i.id !== word.id && i.imageUrl && i.imageUrl !== word.imageUrl), random).slice(0, 3)
    return shuffle([word, ...others], random)
}

/** O'quvchi tilidagi tarjima; yo'q bo'lsa boshqasi. */
export function translationFor(word: StudentVocabWord, locale: string): string {
    const byLocale = { uz: word.translationUz, ru: word.translationRu, en: word.translationEn }[locale]
    return byLocale || word.translationUz || word.translationEn || word.translationRu || ''
}
