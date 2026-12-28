/**
 * Bo'shliqli matnni o'qituvchiga ICHKI SINTAKSISSIZ ko'rsatish uchun model.
 *
 * Saqlanadigan (backendga ketadigan) matn — `[!so'z!]` va `[?a|b*|c?]` belgili matn.
 * O'qituvchi esa oddiy matnni ko'radi va yozadi; bo'shliqlar shu oddiy matnning
 * oraliqlari (`start`–`end`) sifatida saqlanadi. Belgili matn har o'zgarishda shu
 * modeldan qayta yig'iladi.
 */

export interface ComposerGap {
    start: number
    end: number
    kind: 'TEXT' | 'CHOICE'
    /** Tanlovdagi noto'g'ri variantlar (to'g'risi — matndagi so'zning o'zi). */
    wrong: string[]
    /** To'g'ri variant ro'yxatdagi qaysi o'rinda turadi. */
    order: number
}

export interface ComposerModel {
    plain: string
    gaps: ComposerGap[]
}

/** Tanlovda jami ko'pi bilan shuncha variant (to'g'risi bilan birga). */
export const MAX_CHOICE_OPTIONS = 3

const MARK = /\[([!?])(.+?)\1]/g

export function fromMarkup(text: string): ComposerModel {
    let plain = ''
    let last = 0
    const gaps: ComposerGap[] = []
    for (const m of text.matchAll(MARK)) {
        plain += text.slice(last, m.index)
        last = m.index + m[0].length
        if (m[1] === '!') {
            gaps.push({ start: plain.length, end: plain.length + m[2].length, kind: 'TEXT', wrong: [], order: 0 })
            plain += m[2]
            continue
        }
        const raw = m[2].split('|')
        const star = Math.max(0, raw.findIndex((o) => o.endsWith('*')))
        const options = raw.map((o) => (o.endsWith('*') ? o.slice(0, -1) : o))
        const answer = options[star] ?? ''
        gaps.push({
            start: plain.length, end: plain.length + answer.length, kind: 'CHOICE',
            wrong: options.filter((_, i) => i !== star), order: star,
        })
        plain += answer
    }
    return { plain: plain + text.slice(last), gaps }
}

export function toMarkup({ plain, gaps }: ComposerModel): string {
    let out = ''
    let last = 0
    for (const g of [...gaps].sort((a, b) => a.start - b.start)) {
        const answer = plain.slice(g.start, g.end)
        out += plain.slice(last, g.start)
        if (g.kind === 'TEXT') {
            out += `[!${answer}!]`
        } else {
            const options = [...g.wrong]
            options.splice(Math.min(g.order, options.length), 0, `${answer}*`)
            out += `[?${options.join('|')}?]`
        }
        last = g.end
    }
    return out + plain.slice(last)
}

/**
 * To'g'ri variantning o'rni — variantlardan kelib chiqadigan, lekin "doim birinchi"
 * bo'lmagan son. Tasodifiy emas: har chizishda variantlar sakrab yurmasin.
 */
export function choiceOrder(answer: string, wrong: string[]): number {
    const seed = [answer, ...wrong].join('|')
    let h = 0
    for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0
    return h % (wrong.length + 1)
}

const WORD = /[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu
const isWordChar = (ch: string | undefined) => !!ch && /[\p{L}\p{N}]/u.test(ch)

/** Ko'rinish uchun bo'laklar: oddiy matn, bosiladigan so'z va bo'shliq. */
export type Segment =
    | { kind: 'text'; value: string }
    | { kind: 'word'; value: string; start: number; end: number }
    | { kind: 'gap'; gap: ComposerGap; index: number; answer: string }

export function segments({ plain, gaps }: ComposerModel): Segment[] {
    const out: Segment[] = []
    const sorted = [...gaps].sort((a, b) => a.start - b.start)
    let cursor = 0
    const pushText = (from: number, to: number) => {
        const chunk = plain.slice(from, to)
        let last = 0
        for (const m of chunk.matchAll(WORD)) {
            if (m.index > last) out.push({ kind: 'text', value: chunk.slice(last, m.index) })
            out.push({ kind: 'word', value: m[0], start: from + m.index, end: from + m.index + m[0].length })
            last = m.index + m[0].length
        }
        if (last < chunk.length) out.push({ kind: 'text', value: chunk.slice(last) })
    }
    sorted.forEach((gap, index) => {
        pushText(cursor, gap.start)
        out.push({ kind: 'gap', gap, index, answer: plain.slice(gap.start, gap.end) })
        cursor = gap.end
    })
    pushText(cursor, plain.length)
    return out
}

/** `start`dan oldin shu matn necha marta (butun so'z sifatida) uchragan. */
function occurrence(plain: string, needle: string, start: number): number {
    let n = 0
    for (let i = plain.indexOf(needle); i !== -1 && i < start; i = plain.indexOf(needle, i + 1)) {
        if (!isWordChar(plain[i - 1]) && !isWordChar(plain[i + needle.length])) n++
    }
    return n
}

function nth(plain: string, needle: string, k: number): number {
    let n = 0
    for (let i = plain.indexOf(needle); i !== -1; i = plain.indexOf(needle, i + 1)) {
        if (isWordChar(plain[i - 1]) || isWordChar(plain[i + needle.length])) continue
        if (n++ === k) return i
    }
    return -1
}

/**
 * Oddiy matn tahrirlangach bo'shliqlarni yangi matnga ko'chiradi: har bo'shliq o'z
 * so'zining "nechanchi uchrashi" bo'yicha topiladi. So'z o'chirilgan bo'lsa, bo'shliq
 * ham tushib qoladi — `dropped` da soni.
 */
export function remap(model: ComposerModel, plain: string): { model: ComposerModel; dropped: number } {
    const gaps: ComposerGap[] = []
    for (const g of model.gaps) {
        const answer = model.plain.slice(g.start, g.end)
        const at = nth(plain, answer, occurrence(model.plain, answer, g.start))
        if (at === -1 || gaps.some((x) => at < x.end && x.start < at + answer.length)) continue
        gaps.push({ ...g, start: at, end: at + answer.length })
    }
    return { model: { plain, gaps }, dropped: model.gaps.length - gaps.length }
}

export function addGap(model: ComposerModel, start: number, end: number, kind: ComposerGap['kind']): ComposerModel {
    if (model.gaps.some((g) => start < g.end && g.start < end)) return model
    return { ...model, gaps: [...model.gaps, { start, end, kind, wrong: [], order: 0 }] }
}

export function updateGap(model: ComposerModel, start: number, patch: Partial<ComposerGap>): ComposerModel {
    return { ...model, gaps: model.gaps.map((g) => (g.start === start ? { ...g, ...patch } : g)) }
}

export function removeGap(model: ComposerModel, start: number): ComposerModel {
    return { ...model, gaps: model.gaps.filter((g) => g.start !== start) }
}

/**
 * Bo'shliq qilinadigan oraliq: belgilangan matn (chetdagi bo'sh joysiz) yoki, belgilanmagan
 * bo'lsa, kursor turgan so'z. Kursor so'z ichida ham, uning chetida ham bo'lishi mumkin.
 */
export function rangeAt(plain: string, start: number, end: number): { start: number; end: number } | null {
    if (end > start) {
        const chunk = plain.slice(start, end)
        const from = start + (chunk.length - chunk.trimStart().length)
        const to = end - (chunk.length - chunk.trimEnd().length)
        return to > from ? { start: from, end: to } : null
    }
    for (const m of plain.matchAll(WORD)) {
        if (m.index <= start && start <= m.index + m[0].length) return { start: m.index, end: m.index + m[0].length }
    }
    return null
}

/** Kursor (yoki belgilash) qaysi bo'shliq ichida — o'sha bo'shliqning sozlamasi ochiladi. */
export function gapAt(model: ComposerModel, start: number, end: number): ComposerGap | undefined {
    return model.gaps.find((g) => g.start <= start && end <= g.end)
}
