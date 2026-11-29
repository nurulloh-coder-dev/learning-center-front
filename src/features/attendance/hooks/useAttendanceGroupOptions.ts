import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import type { GroupNameDto } from '@/shared/types'
import { fetchAllGroupOptions, fetchTeacherGroupNames, type GroupOption } from '../api/attendanceGroupsApi'

function toOptions(groups: GroupNameDto[]): GroupOption[] {
    return groups.map((group) => ({ value: group.id, label: group.name || group.id }))
}

/**
 * Davomat sahifasidagi guruh tanlagichi.
 *
 * Kalitlar o'qituvchi paneli (`teacherGroups`) va admin formalari
 * (`groupOptions`) bilan umumiy, ma'lumot shakli ham bir xil — kesh bir
 * marta yuklanadi va guruh qo'shilganda birga yangilanadi.
 */
export function useAttendanceGroupOptions(token: string, role: string) {
    const isTeacher = role === 'TEACHER'
    const teacherQuery = useQuery({
        queryKey: queryKeys.teacherGroups(),
        queryFn: () => fetchTeacherGroupNames(token),
        enabled: isTeacher,
        select: toOptions,
    })
    const adminQuery = useQuery({
        queryKey: queryKeys.groupOptions(),
        queryFn: () => fetchAllGroupOptions(token),
        enabled: !isTeacher,
        staleTime: 5 * 60_000,
    })
    const query = isTeacher ? teacherQuery : adminQuery
    return { options: query.data ?? [], isLoading: query.isLoading, error: query.error }
}
