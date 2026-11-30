import type { TranslationKey } from '@/shared/i18n'
import type { BadgeTone } from '@/shared/ui'
import type { AttendanceStatus } from '@/shared/types'

/** Status → nishon rangi. Yangi status qo'shilsa, TS bu yerni majburan eslatadi. */
export const STATUS_TONE: Record<AttendanceStatus, BadgeTone> = {
    PRESENT: 'success',
    ABSENT: 'danger',
    EXCUSED: 'neutral',
}

/**
 * Jadvaldagi belgi: `+` keldi, `−` kelmadi, `S` sababli. Davomat ekrani,
 * o'qituvchi paneli va chop etishda bir xil — o'qituvchi ikki xil belgini
 * o'rganmasin (harf "Present"/"Keldi" tiliga qarab o'zgarib ketardi).
 */
export const STATUS_SYMBOL_KEY: Record<AttendanceStatus, TranslationKey> = {
    PRESENT: 'attendance.presentSymbol',
    ABSENT: 'attendance.absentSymbol',
    EXCUSED: 'attendance.excusedSymbol',
}

/**
 * Bosiladigan kvadratning ranglari.
 *
 * Nishondan farqli o'laroq bu yerda to'yingan fon ishlatiladi — o'qituvchi
 * jadvalga bir qarab kim kelmaganini ko'rishi kerak.
 */
export const STATUS_SQUARE: Record<AttendanceStatus, string> = {
    PRESENT: 'bg-success text-white hover:opacity-90',
    ABSENT: 'bg-danger text-white hover:opacity-90',
    EXCUSED: 'bg-neutral-soft text-fg-muted hover:opacity-90',
}
