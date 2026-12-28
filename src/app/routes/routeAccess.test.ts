import { describe, expect, it } from 'vitest'
import { canManageHomework, canManageLeads } from './routeAccess'

describe('canManageLeads', () => {
    it('super admin doim lidlar bilan ishlaydi', () => {
        expect(canManageLeads({ role: 'SUPER_ADMIN', permissions: [] })).toBe(true)
    })

    it('administrator faqat LEAD_MANAGEMENT ruxsati bilan', () => {
        expect(canManageLeads({ role: 'ADMINISTRATOR', permissions: ['LEAD_MANAGEMENT'] })).toBe(true)
        expect(canManageLeads({ role: 'ADMINISTRATOR', permissions: ['STUDENT_MANAGEMENT'] })).toBe(false)
    })

    it('o’qituvchi va o’quvchi eslatma olmaydi', () => {
        expect(canManageLeads({ role: 'TEACHER', permissions: [] })).toBe(false)
        expect(canManageLeads({ role: 'STUDENT', permissions: [] })).toBe(false)
    })
})

describe('canManageHomework', () => {
    it('faqat HOMEWORK_MANAGEMENT ruxsati bo‘yicha — roldan qat’i nazar', () => {
        expect(canManageHomework({ permissions: ['HOMEWORK_MANAGEMENT'] })).toBe(true)
        expect(canManageHomework({ permissions: ['LEAD_MANAGEMENT', 'GROUP_MANAGEMENT'] })).toBe(false)
        expect(canManageHomework({ permissions: [] })).toBe(false)
    })
})
