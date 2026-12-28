/**
 * Yuklangan audio kaliti → tinglash havolasi. Vazifa DTO'sida faqat kalit saqlanadi
 * (havolani backend o'quvchiga o'zi beradi); tahrirlagich esa shu oynada yuklangan
 * audioni darhol o'ynata olishi uchun havolani shu yerda eslab qoladi.
 */
const urls = new Map<string, string>()

export function rememberAudioUrl(key: string, url: string) {
    urls.set(key, url)
}

export function audioUrlFor(key: string): string | null {
    return urls.get(key) ?? null
}
