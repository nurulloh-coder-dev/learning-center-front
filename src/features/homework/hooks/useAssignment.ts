import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import type { AttemptRequest } from '@/shared/types'
import { fetchAssignmentView, submitAttempt } from '../api/homeworkApi'

export function useAssignmentView(token: string, assignmentId: string) {
    return useQuery({
        queryKey: queryKeys.assignmentView(assignmentId),
        queryFn: () => fetchAssignmentView(token, assignmentId),
        // Variantlar backendda har so'rovda qayta aralashadi — vazifa ustida ishlayotganda
        // fon yangilanishi ro'yxat tartibini o'zgartirib yubormasin.
        staleTime: Infinity,
        refetchOnWindowFocus: false,
        retry: false,
    })
}

export function useSubmitAttempt(token: string) {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (body: AttemptRequest) => submitAttempt(token, body),
        // Dashboard foizi darhol yangilanadi. Vazifaning o'zi esa faqat eskirgan deb
        // belgilanadi: hozir qayta so'ralsa variantlar qaytadan aralashib, ochiq natija
        // ostidagi sahifa o'zgarib qolardi. Bo'limlar ro'yxatiga qaytganda so'raladi.
        onSuccess: async (_dto, body) => {
            await queryClient.invalidateQueries({ queryKey: queryKeys.myAssignments() })
            await queryClient.invalidateQueries({ queryKey: queryKeys.assignmentView(body.assignmentId), refetchType: 'none' })
        },
    })
}
