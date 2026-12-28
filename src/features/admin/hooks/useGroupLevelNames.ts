import { useQuery } from '@tanstack/react-query'
import { apiFetch, queryKeys } from '@/shared/api'
import type { GroupLevelOptionDto } from '@/shared/types'

/**
 * Onboarding qadami uchun guruh darajalari ro'yxatini yuklaydi.
 *
 * Darajalar sonini aniqlash uchun alohida `/count` endpoint'i yo'q.
 * Shuning uchun `/group-level/names` chaqirilib, massiv uzunligi tekshiriladi.
 */
export function useGroupLevelNames(token: string, enabled = true) {
    return useQuery({
        enabled,
        queryKey: queryKeys.groupLevelNameOptions(),
        queryFn: () => apiFetch<GroupLevelOptionDto[]>('/group-level/names', { token }),
    })
}
