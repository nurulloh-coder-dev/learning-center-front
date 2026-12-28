/**
 * Formada **oyiga** nechta dars bo'lishi so'raladi: administrator "oyiga 12 ta"
 * deb o'ylaydi, "jami 36 ta" deb emas. Backend esa jami sonni (`lessonCount`)
 * saqlaydi — yuborishda oylar soniga ko'paytiriladi.
 */
export interface GroupLevelFormInput {
    id?: string
    name: string
    lessonsPerMonth: string
    orderNumber: string
    durationInMonths: string
    monthlyFee: string
}

export interface GroupLevelCreatePayload {
    /** Daraja har doim biror kursga tegishli — backend busiz 400 qaytaradi. */
    courseId: string
    name: string
    lessonCount: number
    orderNumber: number
    durationInMonths: number
    monthlyFee: number
}

/** `PUT /group-level/{id}` tanasi — `orderNumber` bu yerda YO'Q, `name` endi bor. */
export interface GroupLevelUpdatePayload {
    name: string
    lessonCount: number
    durationInMonths: number
    monthlyFee: number
}

// Narx maydoni `360 000` ko'rinishida keladi (`AmountInput`) — bo'shliqlar olib tashlanadi.
function parsePositiveNumber(raw: string): number {
    const sanitized = raw.replace(/\s/g, '')
    if (sanitized === '') return 0
    const value = Number.parseInt(sanitized, 10)
    return Number.isFinite(value) ? value : 0
}

/** Jami darslar = oyiga darslar × oylar soni. */
export function totalLessons(lessonsPerMonth: string, durationInMonths: string): number {
    return parsePositiveNumber(lessonsPerMonth) * parsePositiveNumber(durationInMonths)
}

/**
 * Tahrirlash formasi uchun teskari hisob. Backend `lessonCount` oylar soniga
 * bo'linishini talab qiladi, shuning uchun odatda butun son chiqadi; muddat
 * noma'lum bo'lsa jami son o'zicha ko'rsatiladi.
 */
export function lessonsPerMonth(lessonCount: number | undefined, durationInMonths: number | undefined): string {
    if (lessonCount == null) return ''
    if (!durationInMonths || durationInMonths <= 0) return String(lessonCount)
    return String(Math.round(lessonCount / durationInMonths))
}

export function toCreateGroupLevelPayload(values: GroupLevelFormInput, courseId: string): GroupLevelCreatePayload {
    return {
        courseId,
        name: values.name.trim(),
        lessonCount: totalLessons(values.lessonsPerMonth, values.durationInMonths),
        orderNumber: parsePositiveNumber(values.orderNumber),
        durationInMonths: parsePositiveNumber(values.durationInMonths),
        monthlyFee: parsePositiveNumber(values.monthlyFee),
    }
}

export function toUpdateGroupLevelPayload(values: GroupLevelFormInput): GroupLevelUpdatePayload {
    return {
        name: values.name.trim(),
        lessonCount: totalLessons(values.lessonsPerMonth, values.durationInMonths),
        durationInMonths: parsePositiveNumber(values.durationInMonths),
        monthlyFee: parsePositiveNumber(values.monthlyFee),
    }
}
