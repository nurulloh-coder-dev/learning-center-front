import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { fetchFreeTeacherOptions } from '../api/adminApi'

export interface FreeTeacherQuery {
    dayType?: string
    startTime?: string
    endTime?: string
    /** Yangi guruh: tanlangan daraja. Kurs shundan olinadi. */
    levelId?: string
    /** Tahrirlash: guruhning o'zi — daraja o'zgarmaydi, o'z vaqti "band" sanalmaydi. */
    groupId?: string
}

/**
 * Guruh formasida shu vaqtda bo'sh VA shu kursdan dars beradigan o'qituvchilar.
 * So'rov vaqt to'liq kiritilgach va daraja (yoki guruh) ma'lum bo'lgach yuboriladi:
 * kursni bilmasdan ro'yxat chiqarsak, matematika o'qituvchisi ingliz guruhiga
 * tasodifan qo'yilib qolardi.
 */
export function useFreeTeacherOptions(token: string, query: FreeTeacherQuery) {
    const { dayType, startTime, endTime, levelId, groupId } = query
    const ready = isFreeTeacherQueryReady(query)

    return useQuery({
        queryKey: queryKeys.freeTeacherOptions(dayType, startTime, endTime, levelId || groupId),
        queryFn: () => fetchFreeTeacherOptions(token, dayType, startTime, endTime, { levelId, groupId }),
        enabled: Boolean(token) && ready,
        retry: false,
        staleTime: 60_000,
    })
}

export function isFreeTeacherQueryReady(query: FreeTeacherQuery): boolean {
    const { dayType, startTime, endTime, levelId, groupId } = query
    return Boolean(dayType && startTime && endTime && startTime < endTime && (levelId || groupId))
}
