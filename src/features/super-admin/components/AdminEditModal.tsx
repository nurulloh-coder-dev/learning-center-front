import { useState, type FormEvent } from 'react'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { isCompleteUzPhone, normalizePhone } from '@/shared/lib'
import { Button, ErrorBox, Field, Input, Modal, PhoneInput } from '@/shared/ui'
import type { AdminPermission, UserDto, UserUpdatePayload } from '@/shared/types'
import { PermissionCheckboxes } from './PermissionCheckboxes'
import { buildAdminUpdatePayload } from '../lib/adminPayload'

interface AdminEditModalProps {
    admin: UserDto
    isSaving: boolean
    error: unknown
    onSubmit: (payload: UserUpdatePayload) => void
    onClose: () => void
}

/**
 * Administratorni tahrirlash: ism, telefon, tug'ilgan sana va ruxsatlar.
 *
 * Ruxsatlar `/user/admins` javobidan olinadi (backend `0887817` dan beri
 * qaytaradi). O'z ruxsatini o'zgartirishni backend 403 bilan rad etadi —
 * xato shu oynada ko'rinadi.
 */
export function AdminEditModal({ admin, isSaving, error, onSubmit, onClose }: AdminEditModalProps) {
    const { t } = useT()
    const [fullName, setFullName] = useState(admin.fullName ?? '')
    const [phone, setPhone] = useState(admin.phone ?? '')
    const [birthDate, setBirthDate] = useState(admin.birthDate ?? '')
    const [permissions, setPermissions] = useState<AdminPermission[]>(admin.permissions ?? [])
    const [permissionsTouched, setPermissionsTouched] = useState(false)

    function togglePermission(permission: AdminPermission) {
        setPermissionsTouched(true)
        setPermissions((current) =>
            current.includes(permission) ? current.filter((item) => item !== permission) : [...current, permission]
        )
    }

    const isValid = fullName.trim() !== '' && isCompleteUzPhone(phone)

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (!isValid) return
        onSubmit(
            buildAdminUpdatePayload(
                { fullName: fullName.trim(), phone: normalizePhone(phone), birthDate, permissions },
                Array.isArray(admin.permissions),
                permissionsTouched
            )
        )
    }

    return (
        <Modal eyebrow={t('common.edit')} title={admin.fullName || t('superAdmin.admin.editTitle')} onClose={onClose}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <Field label={t('field.fullName')}>
                    <Input value={fullName} onChange={(event) => setFullName(event.target.value)} required />
                </Field>

                <Field label={t('field.phone')}>
                    <PhoneInput required value={phone} onChange={setPhone} />
                </Field>

                <Field label={t('field.birthDate')}>
                    <Input type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} />
                </Field>

                <PermissionCheckboxes value={permissions} onToggle={togglePermission} />

                {error != null && <ErrorBox>{errorMessage(error)}</ErrorBox>}

                <div className="mt-1 flex justify-end gap-2.5">
                    <Button onClick={onClose}>{t('common.cancel')}</Button>
                    <Button type="submit" variant="primary" disabled={isSaving || !isValid}>
                        {isSaving ? t('common.saving') : t('common.save')}
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
