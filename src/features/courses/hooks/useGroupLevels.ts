import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import type { GroupLevelOrderPayload } from '../lib/groupLevelOrder'
import type { GroupLevelCreatePayload, GroupLevelUpdatePayload } from '../lib/groupLevelPayload'
import {
    createGroupLevel,
    deleteGroupLevel,
    fetchGroupLevels,
    reorderGroupLevels,
    updateGroupLevel,
} from '../api/groupLevelsApi'

/** Bitta kursning darajalari. */
export function useGroupLevels(token: string, courseId: string) {
    return useQuery({
        queryKey: queryKeys.groupLevels(courseId),
        queryFn: () => fetchGroupLevels(token, courseId),
        retry: false,
        staleTime: 30_000,
    })
}

export function useGroupLevelMutations(token: string) {
    const queryClient = useQueryClient()

    /*
     * Daraja o'zgarsa uch joy eskiradi: kurs ichidagi jadval, kurs kartalaridagi
     * nomlar ro'yxati va formalardagi daraja tanlagichlari (guruh, lid formasi).
     */
    const invalidate = () =>
        Promise.all([
            queryClient.invalidateQueries({ queryKey: queryKeys.groupLevels() }),
            queryClient.invalidateQueries({ queryKey: ['course'] }),
            queryClient.invalidateQueries({ queryKey: queryKeys.groupLevelNameOptions() }),
        ])

    const create = useMutation({
        mutationFn: (body: GroupLevelCreatePayload) => createGroupLevel(token, body),
        onSuccess: invalidate,
    })

    const update = useMutation({
        mutationFn: ({ id, body }: { id: string; body: GroupLevelUpdatePayload }) => updateGroupLevel(token, id, body),
        onSuccess: invalidate,
    })

    const remove = useMutation({
        mutationFn: (id: string) => deleteGroupLevel(token, id),
        onSuccess: invalidate,
    })

    const reorder = useMutation({
        mutationFn: (body: GroupLevelOrderPayload) => reorderGroupLevels(token, body),
        onSuccess: invalidate,
    })

    return { create, update, remove, reorder }
}
