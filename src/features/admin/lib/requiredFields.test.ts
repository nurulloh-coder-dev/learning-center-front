import { describe, expect, it } from 'vitest'
import type { FormField } from '../types'
import { missingRequiredFields } from './requiredFields'

const fields: FormField[] = [
    { key: 'name', labelKey: 'field.groupName', type: 'text', required: true },
    { key: 'phone', labelKey: 'field.phone', type: 'tel', required: true },
    { key: 'branchId', labelKey: 'field.branch', type: 'select', required: true },
    { key: 'maxStudents', labelKey: 'field.maxStudents', type: 'number' },
]

describe('missingRequiredFields', () => {
    it('bo‘sh, faqat bo‘shliq va faqat "+998" bo‘lgan maydonlarni qaytaradi', () => {
        const missing = missingRequiredFields(fields, { name: '  ', phone: '+998 ', branchId: '' })
        expect(missing.map((f) => f.key)).toEqual(['name', 'phone', 'branchId'])
    })

    it('ixtiyoriy maydon bo‘sh bo‘lsa ham to‘sqinlik qilmaydi', () => {
        expect(missingRequiredFields(fields, { name: 'A', phone: '+998901112233', branchId: 'b1' })).toEqual([])
    })

    it('yagona filial values da bo‘lmasa ham to‘ldirilgan hisoblanadi', () => {
        const missing = missingRequiredFields(fields, { name: 'A', phone: '+998901112233' }, { branchId: 'b1' })
        expect(missing).toEqual([])
    })
})
