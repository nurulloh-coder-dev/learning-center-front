import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { fetchGroupOverview } from '../api/adminApi'

/**
 * Kalit `entityList('groups', …)` ostida — guruh yaratilgan/o'chirilganda
 * ro'yxat bilan birga grafik ham eskiradi (alohida invalidatsiya shart emas).
 */
export function useGroupOverview(token: string) {
    return useQuery({
        queryKey: queryKeys.entityList('groups', { scope: 'overview', page: 0, size: 200 }),
        queryFn: () => fetchGroupOverview(token),
        staleTime: 60_000,
    })
}
