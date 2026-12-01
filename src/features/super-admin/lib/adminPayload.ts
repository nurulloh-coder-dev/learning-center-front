import type { AdminPermission, UserCreatePayload, UserUpdatePayload } from '@/shared/types'

export interface AdminFormValues {
    fullName: string
    phone: string
    branchId: string
    permissions: AdminPermission[]
}

/**
 * `AdminCreateModal` formasidan `POST /user` tanasiga.
 *
 * `soleBranchId` — filiallar ro'yxatida bitta dona bo'lsa shu yerga
 * keladi va formadagi (yashirilgan, bo'sh) `branchId` o'rnini bosadi.
 * Ikkitadan ko'p bo'lganda `undefined` — administrator o'zi tanlagan
 * qiymat (`values.branchId`) ishlatiladi.
 */
export function buildAdminCreatePayload(
    values: AdminFormValues,
    soleBranchId: string | undefined
): UserCreatePayload {
    return {
        fullName: values.fullName,
        phone: values.phone,
        role: 'ADMINISTRATOR',
        branchId: soleBranchId ?? (values.branchId || undefined),
        permissions: values.permissions,
    }
}

export interface AdminEditValues {
    fullName: string
    phone: string
    birthDate: string
    permissions: AdminPermission[]
}

/**
 * `AdminEditModal` formasidan `PUT /user/{id}` tanasiga.
 *
 * `permissionsKnown` — backend administratorning ruxsatlarini qaytarganmi.
 * Qaytarmagan bo'lsa (`null`) forma bo'sh ro'yxat ko'rsatadi; uni yuborsak
 * backend barcha ruxsatlarni o'chirib yuborardi. Shuning uchun bunday holda
 * ruxsatlar faqat administrator ularni o'zi o'zgartirgandagina ketadi.
 */
export function buildAdminUpdatePayload(
    values: AdminEditValues,
    permissionsKnown: boolean,
    permissionsTouched: boolean
): UserUpdatePayload {
    return {
        fullName: values.fullName,
        phone: values.phone,
        ...(values.birthDate ? { birthDate: values.birthDate } : {}),
        ...(permissionsKnown || permissionsTouched ? { permissions: values.permissions } : {}),
    }
}
