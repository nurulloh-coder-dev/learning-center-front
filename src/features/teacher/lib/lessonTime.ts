import { formatTime } from '@/shared/lib'
import type { TimeTableDto } from '@/shared/types'

export type LessonPhase = 'past' | 'now' | 'upcoming'

/** "HH:mm[:ss]" → kun boshidan beri daqiqa. */
function toMinutes(time: string): number {
    const [hours = 0, minutes = 0] = time.split(':').map(Number)
    return hours * 60 + minutes
}

/**
 * Dars hozir qaysi holatda: o'tgan, ketyapti yoki hali oldinda.
 * Vaqti noma'lum bo'lsa `null` — taxmin qilib noto'g'ri belgi qo'ymaymiz.
 */
export function lessonPhase(timeTable: TimeTableDto | undefined, now: Date): LessonPhase | null {
    if (!timeTable?.startTime || !timeTable.endTime) return null
    const current = now.getHours() * 60 + now.getMinutes()
    if (current < toMinutes(timeTable.startTime)) return 'upcoming'
    if (current < toMinutes(timeTable.endTime)) return 'now'
    return 'past'
}

/** "09:00–10:30"; tugash vaqti yo'q bo'lsa faqat boshlanishi. */
export function formatTimeRange(timeTable: TimeTableDto | undefined): string | undefined {
    if (!timeTable?.startTime) return undefined
    const start = formatTime(timeTable.startTime)
    return timeTable.endTime ? `${start}–${formatTime(timeTable.endTime)}` : start
}

/** Boshlanish vaqti bo'yicha; vaqti noma'lumlar oxirida. */
export function byStartTime(a: TimeTableDto | undefined, b: TimeTableDto | undefined): number {
    const left = a?.startTime ?? '99'
    const right = b?.startTime ?? '99'
    return left.localeCompare(right)
}
