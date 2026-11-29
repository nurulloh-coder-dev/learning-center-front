import { describe, expect, it } from 'vitest'
import { extraPanels, FALLBACK_HOME, otherRoleHomes, roleHome } from './roleHome'

describe('roleHome', () => {
    it('har rolga o‘z manzili', () => {
        expect(roleHome('ADMINISTRATOR')).toBe('/admin')
        expect(roleHome('TEACHER')).toBe('/teacher')
        expect(roleHome('STUDENT')).toBe('/student')
        expect(roleHome('SUPER_ADMIN')).toBe('/super-admin')
        expect(roleHome('DEVELOPER')).toBe('/developer')
    })

    it('noma‘lum rol zaxira manzilga tushadi', () => {
        expect(roleHome('ACCOUNTANT')).toBe(FALLBACK_HOME)
    })

    it('boshqa rollarning sahifalari o‘zinikisiz qaytadi', () => {
        const others = otherRoleHomes('ADMINISTRATOR')
        expect(others).not.toContain('/admin')
        expect(others).toEqual(expect.arrayContaining(['/developer', '/teacher', '/student', '/super-admin', FALLBACK_HOME]))
    })

    // Super admin o'quvchi/o'qituvchi qo'shishi uchun administrator panelini ochadi.
    it('super admin uchun /admin yo‘naltirilmaydi', () => {
        expect(extraPanels('SUPER_ADMIN')).toEqual(['/admin'])
        expect(otherRoleHomes('SUPER_ADMIN')).not.toContain('/admin')
        expect(extraPanels('TEACHER')).toEqual([])
    })
})
