import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { fetchMyGroupCards } from '../api/studentApi'

export function useMyGroupCards(token: string) {
    return useQuery({
        queryKey: queryKeys.myGroupCards(),
        queryFn: () => fetchMyGroupCards(token),
    })
}
