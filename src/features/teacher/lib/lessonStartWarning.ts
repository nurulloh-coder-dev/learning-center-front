import type { DayType } from '@/shared/types'
import { dayTypeOf } from './dayParity'

export type LessonStartWarning = 'notLessonDay' | 'alreadyToday'

/** Mahalliy sana "yyyy-MM-dd" — `toISOString()` UTC beradi va tunda kun siljiydi. */
function localDateKey(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${date.getFullYear()}-${month}-${day}`
}

/**
 * "Darsni boshlash" dan oldingi ogohlantirishlar.
 *
 * Taqiq EMAS — dars ko'chirilgan yoki qo'shimcha dars bo'lishi mumkin. Lekin
 * backend hech birini tekshirmaydi: o'qituvchi adashib guruh kuni bo'lmagan
 * kunda yoki bir kunda ikkinchi darsni ochsa, dars raqami siljib ketadi
 * (2.4 → 2.5) va oy oldinroq yopiladi.
 *
 * `lessonDates` — shu guruhning shu oydagi dars/davomat sanalari
 * ("yyyy-MM-dd" yoki "yyyy-MM-ddTHH:mm:ss"); faqat sana qismi solishtiriladi.
 */
export function lessonStartWarnings(
    groupDayType: DayType | undefined,
    lessonDates: (string | undefined)[],
    today: Date
): LessonStartWarning[] {
    const warnings: LessonStartWarning[] = []
    if (groupDayType && dayTypeOf(today) !== groupDayType) warnings.push('notLessonDay')
    const todayKey = localDateKey(today)
    if (lessonDates.some((date) => date?.slice(0, 10) === todayKey)) warnings.push('alreadyToday')
    return warnings
}
