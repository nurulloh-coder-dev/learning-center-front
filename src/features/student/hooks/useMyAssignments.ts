import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { fetchMyAssignments } from '../api/studentApi'

export function useMyAssignments(token: string) {
    return useQuery({
        queryKey: queryKeys.myAssignments(),
        queryFn: () => fetchMyAssignments(token),
    })
}
