/**
 * O'quvchi hozir qaysi guruh bilan ishlayotgani shu brauzerda saqlanadi:
 * backend tanlovni saqlamaydi, frontend esa `groupId` ni kerakli so'rovlarga
 * qo'shib yuboradi. Kalitda foydalanuvchi va markaz bor — bir qurilmada ikki
 * o'quvchi yoki bitta odam ikki markazda kirsa, tanlovlar aralashmasin.
 */
const KEY_PREFIX = 'alia-active-group'

export function activeGroupKey(userId: unknown, organizationId: unknown): string {
    return `${KEY_PREFIX}:${String(userId ?? '')}:${String(organizationId ?? '')}`
}

export function readActiveGroup(key: string): string {
    try {
        return localStorage.getItem(key) ?? ''
    } catch {
        // Maxfiy rejim yoki o'chirilgan storage — tanlov shu sahifa ochiq turguncha qoladi.
        return ''
    }
}

export function saveActiveGroup(key: string, groupId: string): void {
    try {
        localStorage.setItem(key, groupId)
    } catch {
        // Yozib bo'lmasa ham ekran ishlayveradi — faqat yangilangach birinchi guruh tanlanadi.
    }
}

/**
 * Saqlangan guruh hali ro'yxatda bo'lsa — o'sha; bo'lmasa (guruhdan chiqarilgan
 * yoki hali tanlanmagan) — birinchisi, ya'ni eng eski yozilgan guruh.
 */
export function pickActiveGroup(groupIds: string[], storedId: string): string {
    return groupIds.includes(storedId) ? storedId : (groupIds[0] ?? '')
}
