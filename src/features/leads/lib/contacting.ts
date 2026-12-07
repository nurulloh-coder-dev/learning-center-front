import type { LeadDto } from '@/shared/types'

/**
 * Lid bilan hozir aynan shu xodim gaplashyaptimi.
 *
 * Backend kimligini faqat ism bilan qaytaradi (`lastContactedBy` —
 * `authenticateAndGetUserName`), id yo'q. Shuning uchun ism bo'yicha
 * solishtiramiz; ism bo'lmasa "meniki" deb hisoblamaymiz — aks holda
 * boshqaning suhbatini tugatish tugmasi chiqib qolardi.
 */
export function isContactedByMe(lead: Pick<LeadDto, 'contacting' | 'lastContactedBy'>, myName: string | undefined): boolean {
    if (!lead.contacting || !lead.lastContactedBy || !myName) return false
    return lead.lastContactedBy.trim() === myName.trim()
}
