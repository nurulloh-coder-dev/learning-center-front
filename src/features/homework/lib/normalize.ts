/**
 * Backend bilan AYNAN bir xil normallashtirish (`AttemptService.normalize`):
 * bo'shliqlarni qisqartirish, NFC, kichik harf. Farq qilsa, so'z to'g'ri
 * yozilsa ham "xato" bo'lib qoladi.
 */
export function normalize(text: string): string {
    return text.trim().replace(/\s+/g, ' ').normalize('NFC').toLowerCase()
}

/** So'z yoki uning muqobil yozilishiga tengmi. */
export function matchesWord(typed: string, word: string, alternative?: string | null): boolean {
    const value = normalize(typed)
    if (!value) return false
    return value === normalize(word) || (!!alternative && value === normalize(alternative))
}

/**
 * Ko'rinadigan belgilar (grapheme) — "狗" bitta, "Straße" oltita. `length`
 * UTF-16 birliklarini sanaydi va emoji yoki birikma harflarda adashadi.
 */
export function graphemes(text: string): string[] {
    if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
        const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
        return Array.from(segmenter.segment(text), (s) => s.segment)
    }
    return Array.from(text)
}
