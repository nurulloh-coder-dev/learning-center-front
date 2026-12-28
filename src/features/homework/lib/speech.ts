/**
 * Brauzerning nutqni tanish API'si (Chrome, Edge). Tiplari TypeScript'ning
 * standart DOM kutubxonasida yo'q — kerakli qismi shu yerda.
 */
export interface Recognizer {
    lang: string
    interimResults: boolean
    maxAlternatives: number
    onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
    onerror: ((e: { error: string }) => void) | null
    onend: (() => void) | null
    start: () => void
    stop: () => void
}

type RecognizerCtor = new () => Recognizer

export function speechRecognizer(): RecognizerCtor | null {
    if (typeof window === 'undefined') return null
    const w = window as unknown as { SpeechRecognition?: RecognizerCtor; webkitSpeechRecognition?: RecognizerCtor }
    return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

/** Natijadagi barcha muqobil eshitilganlar — biri to'g'ri bo'lsa, qabul qilinadi. */
export function transcripts(results: ArrayLike<ArrayLike<{ transcript: string }>>): string[] {
    const out: string[] = []
    for (let i = 0; i < results.length; i++) {
        for (let j = 0; j < results[i].length; j++) out.push(results[i][j].transcript)
    }
    return out
}
