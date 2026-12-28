import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { fetchRoomConflicts, type RoomConflictQuery } from '../api/adminApi'

/** Xona nomi yozilayotganda har harfga so'rov ketmasin. */
function useDebounced<T>(value: T, delayMs: number): T {
    const [debounced, setDebounced] = useState(value)
    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delayMs)
        return () => clearTimeout(timer)
    }, [value, delayMs])
    return debounced
}

/**
 * Shu xona shu kunlarda, kesishgan vaqtda bandmi. Natija faqat ogohlantirish:
 * eski guruh yangisi boshlanishidan oldin tugashi mumkin, shuning uchun
 * saqlash bloklanmaydi.
 */
export function useRoomConflicts(token: string, query: RoomConflictQuery) {
    const room = useDebounced(query.room.trim(), 400)
    const params = { ...query, room }
    const ready = Boolean(
        token && room && params.dayType && params.startTime && params.endTime && params.startTime < params.endTime
        && (params.branchId || params.excludeGroupId)
    )

    return useQuery({
        queryKey: queryKeys.roomConflicts({ ...params }),
        queryFn: () => fetchRoomConflicts(token, params),
        enabled: ready,
        retry: false,
        staleTime: 30_000,
    })
}
