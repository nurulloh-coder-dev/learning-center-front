/**
 * O'qituvchi yozadigan bo'shliq sintaksisi:
 *   [!so'z!]          — yoziladigan bo'shliq, javob "so'z"
 *   [?go*|jump|scare?] — tanlanadigan, "*" to'g'ri variantni belgilaydi
 *
 * Backend `\[([!?])(.+?)\1]` bilan tekshiradi; bu yerda ham xuddi shu tartibda
 * sanaymiz, aks holda o'quvchi javobining raqami boshqa bo'shliqqa tushadi.
 */

export type GapError =
    | { code: 'noGaps' }
    | { code: 'unclosed'; snippet: string }
    | { code: 'empty' }
    | { code: 'choiceOptions'; snippet: string }
    | { code: 'choiceStar'; snippet: string }
    | { code: 'badTyped'; snippet: string }

export interface ParsedGap {
    kind: 'TEXT' | 'CHOICE'
    /** TEXT uchun javob; CHOICE uchun "*" siz variantlar. */
    answer: string
    options: string[]
}

export interface GapCheck {
    gaps: ParsedGap[]
    errors: GapError[]
}

const OPEN = /\[([!?])/g

export function checkGapText(text: string): GapCheck {
    const gaps: ParsedGap[] = []
    const errors: GapError[] = []
    OPEN.lastIndex = 0
    let match: RegExpExecArray | null
    let cursor = 0
    while ((match = OPEN.exec(text))) {
        if (match.index < cursor) continue
        const marker = match[1]
        const close = text.indexOf(`${marker}]`, match.index + 2)
        if (close === -1) {
            errors.push({ code: 'unclosed', snippet: text.slice(match.index, match.index + 16) })
            break
        }
        const inside = text.slice(match.index + 2, close)
        const snippet = text.slice(match.index, close + 2)
        cursor = close + 2
        OPEN.lastIndex = cursor
        if (!inside.trim()) {
            errors.push({ code: 'empty' })
            continue
        }
        if (marker === '!') {
            if (inside.includes('!') || inside.includes(']') || inside.includes('[')) {
                errors.push({ code: 'badTyped', snippet })
            }
            gaps.push({ kind: 'TEXT', answer: inside, options: [] })
        } else {
            const raw = inside.split('|')
            const options = raw.map((o) => (o.endsWith('*') ? o.slice(0, -1) : o))
            const stars = raw.filter((o) => o.endsWith('*')).length
            if (options.length < 2 || options.some((o) => !o.trim())) errors.push({ code: 'choiceOptions', snippet })
            if (stars !== 1) errors.push({ code: 'choiceStar', snippet })
            gaps.push({ kind: 'CHOICE', answer: options[raw.findIndex((o) => o.endsWith('*'))] ?? '', options })
        }
    }
    if (gaps.length === 0 && errors.length === 0) errors.push({ code: 'noGaps' })
    return { gaps, errors }
}

/** Matnning bir bo'lagi: oddiy matn yoki `{n}` bo'shliq. O'quvchi sahifasi va natijada ishlatiladi. */
export type TextPart = { kind: 'text'; value: string } | { kind: 'gap'; index: number }

/** O'quvchi ko'rinishidagi `{0}` belgilarini bo'laklarga ajratadi, qatorlar bo'yicha. */
export function splitStudentText(text: string): TextPart[][] {
    return text.split('\n').map((line) => {
        const parts: TextPart[] = []
        const re = /\{(\d+)\}/g
        let last = 0
        let m: RegExpExecArray | null
        while ((m = re.exec(line))) {
            if (m.index > last) parts.push({ kind: 'text', value: line.slice(last, m.index) })
            parts.push({ kind: 'gap', index: Number(m[1]) })
            last = m.index + m[0].length
        }
        if (last < line.length) parts.push({ kind: 'text', value: line.slice(last) })
        return parts
    })
}

/**
 * Katta matnni sahifalarga bo'lish: faqat `---` dan iborat qator yangi sahifa
 * boshlaydi. Backend `---` ni hech qachon ko'rmaydi.
 */
export function splitPages(text: string): string[] {
    return text
        .split(/\r?\n/)
        .reduce<string[][]>(
            (pages, line) => {
                if (line.trim() === '---') pages.push([])
                else pages[pages.length - 1].push(line)
                return pages
            },
            [[]],
        )
        .map((lines) => lines.join('\n').trim())
        .filter(Boolean)
}

/** O'qituvchi oldindan ko'rishi uchun: bo'shliqlar o'rnida javob bilan bo'lak. */
export type PreviewPart = { kind: 'text'; value: string } | { kind: 'gap'; number: number; gap: ParsedGap }

export function previewLines(text: string): PreviewPart[][] {
    let number = 0
    return text.split('\n').map((line) => {
        const parts: PreviewPart[] = []
        const re = /\[([!?])(.+?)\1]/g
        let last = 0
        let m: RegExpExecArray | null
        while ((m = re.exec(line))) {
            if (m.index > last) parts.push({ kind: 'text', value: line.slice(last, m.index) })
            const parsed = checkGapText(m[0]).gaps[0]
            if (parsed) parts.push({ kind: 'gap', number: ++number, gap: parsed })
            last = m.index + m[0].length
        }
        if (last < line.length) parts.push({ kind: 'text', value: line.slice(last) })
        return parts
    })
}
