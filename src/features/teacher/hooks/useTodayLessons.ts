import { useQueries } from '@tanstack/react-query'
import { fetchGroupInfo, queryKeys } from '@/shared/api'
import type { GroupNameDto, TimeTableDto } from '@/shared/types'
import { dayTypeOf } from '../lib/dayParity'
import { byStartTime } from '../lib/lessonTime'

export interface TodayLesson {
    groupId: string
    groupName?: string
    room?: string
    timeTable?: TimeTableDto
}

/**
 * Bugun darsi bor guruhlar, boshlanish vaqti bo'yicha.
 *
 * Guruhlar ro'yxati (`/group/groups`) vaqt va xonani bermaydi — ular
 * `groupInfo` da. Kalit bosh sahifadagi `useGroupInfo` bilan bir xil,
 * shuning uchun tanlangan guruh qayta so'ralmaydi; qolganlari bittadan
 * (o'qituvchida bir kunda odatda 2–4 guruh).
 */
export function useTodayLessons(token: string, groups: GroupNameDto[], today: Date): TodayLesson[] {
    const dayType = dayTypeOf(today)
    const todays = dayType ? groups.filter((group) => group.dayType === dayType) : []

    const infos = useQueries({
        queries: todays.map((group) => ({
            queryKey: queryKeys.groupInfo(group.id),
            queryFn: () => fetchGroupInfo(token, group.id),
        })),
    })

    return todays
        .map((group, index) => {
            const info = infos[index]?.data?.groupDto
            return { groupId: group.id, groupName: group.name, room: info?.room, timeTable: info?.timeTable }
        })
        .sort((a, b) => byStartTime(a.timeTable, b.timeTable))
}
