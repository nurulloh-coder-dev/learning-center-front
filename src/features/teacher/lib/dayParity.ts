import type { DayType, GroupNameDto } from '@/shared/types'

export type DayFilter = 'all' | DayType

/**
 * Guruhlarni jadval turi bo'yicha filtrlash.
 *
 * Backend guruhga `ODD` (Du/Cho/Ju) yoki `EVEN` (Se/Pay/Sha) turini
 * biriktiradi — bizda hisoblash kerak emas, tayyor qiymat keladi.
 *
 * MUHIM: `GET /group/groups` hozircha `GroupNameProjection` qaytaradi,
 * ya'ni faqat `id` va `name`. Proyeksiyaga `getDayType()` qo'shilsa,
 * filtr o'zi ishlab ketadi — shuning uchun `dayType` optional.
 */
export function groupMatchesFilter(group: GroupNameDto, filter: DayFilter): boolean {
    if (filter === 'all') return true
    return group.dayType === filter
}

/**
 * Sananing jadval turi: Du/Cho/Ju — `ODD`, Se/Pay/Sha — `EVEN`,
 * yakshanba — `null` (bu kunda guruh darsi bo'lmaydi).
 *
 * `getDay()` da 0 — yakshanba, 1 — dushanba, shuning uchun toq raqam
 * aynan "toq kunlar"ga to'g'ri keladi.
 */
export function dayTypeOf(date: Date): DayType | null {
    const day = date.getDay()
    if (day === 0) return null
    return day % 2 === 1 ? 'ODD' : 'EVEN'
}

/** Filtr foydali bo'lishi uchun kamida bitta guruhda `dayType` bo'lishi kerak. */
export function canFilterByDayType(groups: GroupNameDto[]): boolean {
    return groups.some((group) => group.dayType !== undefined)
}
