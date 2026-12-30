import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { fetchMyAssignment } from '../api/studentApi'

/** Guruh tanlanmaguncha so'rov yuborilmaydi — backend `groupId` siz javob bermaydi. */
export function useMyAssignment(token: string, groupId: string) {
    return useQuery({
        queryKey: queryKeys.myAssignment(groupId),
        queryFn: () => fetchMyAssignment(token, groupId),
        enabled: groupId !== '',
    })
}
