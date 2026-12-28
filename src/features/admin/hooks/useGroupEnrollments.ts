import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { createEnrollment, deleteEnrollment, fetchGroupEnrollments } from '../api/enrollmentApi'

/** Guruh ro'yxati va jadvaldagi "O'quvchilar soni" ustuni birga yangilansin. */
function refresh(queryClient: QueryClient, groupId: string) {
    return Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.groupEnrollments(groupId) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.entityKind('groups') }),
    ])
}

export function useGroupEnrollments(token: string, groupId: string) {
    return useQuery({
        queryKey: queryKeys.groupEnrollments(groupId),
        queryFn: () => fetchGroupEnrollments(token, groupId),
        enabled: groupId !== '',
    })
}

export function useAddEnrollment(token: string, groupId: string) {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (studentId: string) => createEnrollment(token, { studentId, groupId }),
        onSuccess: () => refresh(queryClient, groupId),
    })
}

/** Guruhdan chiqarish — sabab majburiy (backend `@RequestParam` si shunday). */
export function useRemoveEnrollment(token: string, groupId: string) {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, reason }: { id: string; reason: string }) =>
            deleteEnrollment(token, id, reason),
        onSuccess: () => refresh(queryClient, groupId),
    })
}
