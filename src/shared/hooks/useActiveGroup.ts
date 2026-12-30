import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchMyGroupCards, queryKeys } from '@/shared/api'
import { activeGroupKey, pickActiveGroup, readActiveGroup, saveActiveGroup } from '@/shared/lib'

/**
 * O'quvchining guruhlari va hozirgi guruhi. Tanlov sozlamalarda almashtiriladi va
 * brauzerda saqlanadi; panel esa shu guruhning `groupId` sini so'rovlarga qo'shadi.
 * Bitta guruhda tanlov yo'q — o'sha guruh o'zi hozirgisi.
 *
 * Tanlov server ma'lumoti emas, foydalanuvchining afzalligi — shuning uchun
 * `useState` + storage; guruhlar ro'yxati esa TanStack Query'da.
 */
export function useActiveGroup(token: string, claims: { userId?: unknown; organizationId?: unknown }) {
    const groupsQuery = useQuery({
        queryKey: queryKeys.myGroupCards(),
        queryFn: () => fetchMyGroupCards(token),
    })
    const groups = useMemo(() => groupsQuery.data ?? [], [groupsQuery.data])

    const key = activeGroupKey(claims.userId, claims.organizationId)
    const [storedId, setStoredId] = useState(() => readActiveGroup(key))

    const switchGroup = (groupId: string) => {
        saveActiveGroup(key, groupId)
        setStoredId(groupId)
    }

    return {
        groups,
        isLoading: groupsQuery.isLoading,
        error: groupsQuery.error,
        activeGroupId: pickActiveGroup(groups.map((group) => group.groupId), storedId),
        switchGroup,
    }
}
