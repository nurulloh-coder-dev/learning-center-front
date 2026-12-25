import { useState, type FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { errorMessage, queryKeys } from '@/shared/api'
import { useMyOrganization } from '@/shared/hooks'
import { useT } from '@/shared/i18n'
import { cn, normalizePhone } from '@/shared/lib'
import { Avatar, Button, CardTitle, ErrorBox, Field, Input, Panel, PhoneInput } from '@/shared/ui'
import { space, text } from '@/shared/ui/themeClasses'
import { updateOwnOrganization } from '../api/superAdminApi'
import type { OrganizationDto } from '@/shared/types'

/**
 * Super-adminning O'Z markazi.
 *
 * Tashkilotlar RO'YXATI bu panelda yo'q: markaz egasi boshqa markazlarni
 * ko'rmasligi kerak. Yangi tashkilot ochish ham bu yerda emas — u faqat
 * dasturchi panelida bo'ladi.
 */
export function OrganizationPanel({
    token,
    organizationId,
}: {
    token: string
    organizationId?: string
}) {
    const { data: organization, isLoading } = useMyOrganization(token, organizationId)

    if (isLoading || !organization) return null

    /*
     * Forma ALOHIDA komponentda va `key` bilan qayta yaratiladi.
     *
     * Aks holda ma'lumot kelganda uni effekt ichida `setState` bilan
     * to'ldirishga to'g'ri kelardi — bu `react-hooks/set-state-in-effect`
     * qoidasiga ziddir va yozib turgan matn ustiga eski qiymat tushish
     * xavfi bor. `key` o'zgarsa React komponentni yangidan yaratadi va
     * boshlang'ich qiymatlar o'zi to'g'ri bo'ladi.
     */
    return (
        <OrganizationForm
            key={organization.id}
            token={token}
            organizationId={organizationId ?? organization.id}
            initial={organization}
        />
    )
}

function OrganizationForm({
    token,
    organizationId,
    initial,
}: {
    token: string
    organizationId: string
    initial: OrganizationDto
}) {
    const { t } = useT()
    const queryClient = useQueryClient()

    const [name, setName] = useState(initial.name ?? '')
    const [phone, setPhone] = useState(initial.phone ?? '')
    const [email, setEmail] = useState(initial.email ?? '')
    const [website, setWebsite] = useState(initial.website ?? '')

    const save = useMutation({
        mutationFn: () =>
            updateOwnOrganization(token, organizationId, {
                name: name.trim(),
                phone: normalizePhone(phone) || undefined,
                email: email.trim() || undefined,
                website: website.trim() || undefined,
            }),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.organization(organizationId) })
        },
    })

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        save.mutate()
    }

    /*
     * Havola to'g'riligini tekshiramiz, lekin YOZISHGA TO'SQINLIK
     * QILMAYMIZ: odam "alia.uz" deb yozishi mumkin va uni xato deb
     * rad etsak, u nima kutilayotganini tushunmaydi. Shuning uchun
     * shunchaki yonida ochiladigan havola ko'rsatiladi.
     */
    const websiteHref = website.trim()
        ? /^https?:\/\//i.test(website.trim())
            ? website.trim()
            : `https://${website.trim()}`
        : null

    return (
        <div className={cn('grid items-start lg:grid-cols-3', space.section)}>
            {/* Markaz nomi — sahifaning asosiy narsasi, forma esa ikkinchi darajada. */}
            <Panel className="flex flex-col items-center gap-2 text-center">
                <Avatar name={name} size="lg" fallback="initials" />
                <h2 className={cn(text.heading, 'max-w-full break-words')}>
                    {name || t('superAdmin.section.organization')}
                </h2>
                {email && <p className="text-sm text-fg-muted">{email}</p>}
                {websiteHref && (
                    <a
                        href={websiteHref}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-sm text-accent-fg underline-offset-2 hover:underline"
                    >
                        {website.trim()}
                    </a>
                )}
            </Panel>

            <Panel className="lg:col-span-2">
                <CardTitle>{t('superAdmin.editDetails')}</CardTitle>

                <form onSubmit={handleSubmit} className="mt-4 flex max-w-lg flex-col gap-4">
                    <Field label={t('field.organizationName')}>
                        <Input required value={name} onChange={(event) => setName(event.target.value)} />
                    </Field>

                    <Field label={t('field.phone')}>
                        <PhoneInput value={phone} onChange={setPhone} />
                    </Field>

                    <Field label={t('organization.email')}>
                        <Input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                    </Field>

                    <Field label={t('organization.website')}>
                        <Input value={website} onChange={(event) => setWebsite(event.target.value)} />
                    </Field>

                    {save.error != null && <ErrorBox>{errorMessage(save.error)}</ErrorBox>}

                    <div className="mt-1 flex items-center justify-end gap-3">
                        {save.isSuccess && !save.isPending && (
                            <span className="text-sm text-success-fg">
                                {t('superAdmin.organizationSaved')}
                            </span>
                        )}
                        <Button type="submit" variant="primary" disabled={save.isPending}>
                            {save.isPending ? t('common.saving') : t('common.save')}
                        </Button>
                    </div>
                </form>
            </Panel>
        </div>
    )
}
