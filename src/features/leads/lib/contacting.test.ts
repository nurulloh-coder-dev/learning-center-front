import { describe, expect, it } from 'vitest'
import { applyContactEvent, isContactedByMe } from './contacting'

const me = { userId: 'u1', name: 'Harry Kane' }

describe('isContactedByMe', () => {
    it('oqimdan id kelgan bo’lsa id bo’yicha solishtiradi (bir xil ism adashtirmaydi)', () => {
        const lead = { id: 'l1', contacting: true, lastContactedBy: 'Harry Kane' }
        expect(isContactedByMe(lead, me, { l1: 'u1' })).toBe(true)
        expect(isContactedByMe(lead, me, { l1: 'u2' })).toBe(false)
    })

    it('id hali noma’lum bo’lsa ism bo’yicha', () => {
        expect(isContactedByMe({ id: 'l1', contacting: true, lastContactedBy: 'Harry Kane' }, me)).toBe(true)
        expect(isContactedByMe({ id: 'l1', contacting: true, lastContactedBy: 'Ali Valiyev' }, me)).toBe(false)
    })

    it('suhbat tugagan yoki ma’lumot yo’q — meniki emas', () => {
        expect(isContactedByMe({ id: 'l1', contacting: false, lastContactedBy: 'Harry Kane' }, me, { l1: 'u1' })).toBe(false)
        expect(isContactedByMe({ id: 'l1', contacting: true, lastContactedBy: null }, me)).toBe(false)
        expect(isContactedByMe({ id: 'l1', contacting: true, lastContactedBy: 'Harry Kane' }, {})).toBe(false)
    })
})

describe('applyContactEvent', () => {
    it('LEAD_CONTACTING xodim id sini eslab qoladi, ENDED o’chiradi', () => {
        const started = applyContactEvent({}, { leadId: 'l1', action: 'LEAD_CONTACTING', changedByUserId: 'u1' })
        expect(started).toEqual({ l1: 'u1' })
        expect(applyContactEvent(started, { leadId: 'l1', action: 'LEAD_CONTACTING_ENDED', changedByUserId: 'u1' })).toEqual({})
    })

    it('boshqa hodisalar xaritani o’zgartirmaydi', () => {
        const contactors = { l1: 'u1' }
        expect(applyContactEvent(contactors, { leadId: 'l1', action: 'UPDATE', changedByUserId: 'u2' })).toBe(contactors)
    })
})
