import type { FormField, FormValues } from '../types'

function isEmpty(value: unknown): boolean {
    if (value == null) return true
    if (Array.isArray(value)) return value.length === 0
    // Telefon maydoni bo'sh bo'lsa ham "+998" prefiksini saqlashi mumkin.
    return String(value).replace(/\s/g, '').replace(/^\+998$/, '') === ''
}

/**
 * To'ldirilmagan majburiy maydonlar. Faqat ekranda ko'rinib turganlari tekshiriladi:
 * yashirilgan maydonni administrator to'ldira olmaydi. `overrides` — `values` da
 * yo'q, lekin yuborishda qo'yiladigan qiymatlar (yagona filial).
 */
export function missingRequiredFields(
    fields: FormField[],
    values: FormValues,
    overrides: FormValues = {}
): FormField[] {
    return fields.filter((field) => field.required && isEmpty(overrides[field.key] ?? values[field.key]))
}
