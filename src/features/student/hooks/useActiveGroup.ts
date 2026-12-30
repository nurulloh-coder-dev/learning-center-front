import { useState } from 'react'
import { activeGroupKey, pickActiveGroup, readActiveGroup, saveActiveGroup } from '../lib/activeGroup'

/**
 * Hozirgi guruh: saqlangan tanlov yoki birinchi guruh. Bu server ma'lumoti
 * emas, balki foydalanuvchining tanlovi — shuning uchun `useState` + storage.
 */
export function useActiveGroup(claims: { userId?: unknown; organizationId?: unknown }, groupIds: string[]) {
    const key = activeGroupKey(claims.userId, claims.organizationId)
    const [storedId, setStoredId] = useState(() => readActiveGroup(key))

    const switchGroup = (groupId: string) => {
        saveActiveGroup(key, groupId)
        setStoredId(groupId)
    }

    return { activeGroupId: pickActiveGroup(groupIds, storedId), switchGroup }
}
