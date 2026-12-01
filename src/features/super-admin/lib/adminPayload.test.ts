import { describe, expect, it } from 'vitest'
import { buildAdminCreatePayload, buildAdminUpdatePayload } from './adminPayload'

describe('buildAdminCreatePayload', () => {
    it('rolni ADMINISTRATOR qilib qo‘yadi va tanlangan ruxsatlarni yuboradi', () => {
        const payload = buildAdminCreatePayload(
            { fullName: 'Kamola Rustamova', phone: '+998901234567', branchId: 'b2', permissions: ['LEAD_MANAGEMENT'] },
            undefined
        )
        expect(payload).toEqual({
            fullName: 'Kamola Rustamova',
            phone: '+998901234567',
            role: 'ADMINISTRATOR',
            branchId: 'b2',
            permissions: ['LEAD_MANAGEMENT'],
        })
    })

    it('filial bitta bo‘lsa (soleBranchId berilsa) forma qiymatini bosib o‘tadi', () => {
        const payload = buildAdminCreatePayload(
            { fullName: 'Sardor Mirzayev', phone: '+998901234567', branchId: '', permissions: [] },
            'b1'
        )
        expect(payload.branchId).toBe('b1')
    })

    it('filial ko‘p bo‘lganda (soleBranchId yo‘q) administrator tanlagan qiymat ishlatiladi', () => {
        const payload = buildAdminCreatePayload(
            { fullName: 'Sardor Mirzayev', phone: '+998901234567', branchId: 'b3', permissions: [] },
            undefined
        )
        expect(payload.branchId).toBe('b3')
    })

    it('filial tanlanmagan va bitta ham bo‘lmasa branchId yuborilmaydi', () => {
        const payload = buildAdminCreatePayload(
            { fullName: 'Sardor Mirzayev', phone: '+998901234567', branchId: '', permissions: [] },
            undefined
        )
        expect(payload.branchId).toBeUndefined()
    })
})

describe('buildAdminUpdatePayload', () => {
    const values = { fullName: 'Kamola', phone: '+998901234567', birthDate: '', permissions: ['LEAD_MANAGEMENT' as const] }

    it('ruxsatlar ma’lum bo’lsa ularni yuboradi, bo’sh sanani yubormaydi', () => {
        expect(buildAdminUpdatePayload(values, true, false)).toEqual({
            fullName: 'Kamola',
            phone: '+998901234567',
            permissions: ['LEAD_MANAGEMENT'],
        })
    })

    // Backend ruxsatlarni qaytarmagan bo'lsa bo'sh ro'yxat yuborilsa hammasi o'chib ketardi.
    it('ruxsatlar noma’lum va tegilmagan bo’lsa ularni yubormaydi', () => {
        expect(buildAdminUpdatePayload({ ...values, permissions: [] }, false, false)).not.toHaveProperty('permissions')
    })

    it('ruxsatlar noma’lum bo’lsa ham, administrator o’zgartirsa yuboradi', () => {
        expect(buildAdminUpdatePayload(values, false, true)).toMatchObject({ permissions: ['LEAD_MANAGEMENT'] })
    })
})
