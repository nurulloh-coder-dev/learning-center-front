import type { LeadDto } from '@/shared/types'

/** Kirgan xodim: id (JWT `userId`) va ism (JWT `fullName`). */
export interface Me {
    userId?: string
    name?: string
}

/** Jonli oqimdagi `lead-changed` tanasining bizga kerakli qismi (`LeadChangedEvent`). */
export interface LeadChangeEvent {
    leadId?: string
    action?: string
    changedByUserId?: string | null
}

/** leadId → hozir gaplashayotgan xodimning id si. */
export type Contactors = Record<string, string>

/**
 * Oqim hodisasidan "kim gaplashyapti" xaritasini yangilaydi.
 *
 * Backend xodim id sini faqat hodisada yuboradi, `LeadDto` da yo'q — shuning
 * uchun uni shu yerda eslab qolamiz. Boshqa hodisalar xaritaga tegmaydi.
 */
export function applyContactEvent(contactors: Contactors, event: LeadChangeEvent): Contactors {
    if (!event.leadId) return contactors
    if (event.action === 'LEAD_CONTACTING' && event.changedByUserId) {
        return { ...contactors, [event.leadId]: event.changedByUserId }
    }
    if (event.action === 'LEAD_CONTACTING_ENDED' && event.leadId in contactors) {
        const next = { ...contactors }
        delete next[event.leadId]
        return next
    }
    return contactors
}

/**
 * Lid bilan hozir aynan shu xodim gaplashyaptimi.
 *
 * Oqimdan kelgan id bo'lsa — id bo'yicha (bir xil ismli ikki xodim
 * adashmaydi). Sahifa endi ochilgan va hodisa hali kelmagan bo'lsa —
 * `lastContactedBy` ismi bo'yicha. Hech biri bo'lmasa "meniki emas": aks holda
 * boshqaning suhbatini tugatish tugmasi chiqib qolardi.
 */
export function isContactedByMe(
    lead: Pick<LeadDto, 'id' | 'contacting' | 'lastContactedBy'>,
    me: Me,
    contactors: Contactors = {}
): boolean {
    if (!lead.contacting) return false
    const contactorId = contactors[lead.id]
    if (contactorId) return Boolean(me.userId) && contactorId === me.userId
    if (!lead.lastContactedBy || !me.name) return false
    return lead.lastContactedBy.trim() === me.name.trim()
}
