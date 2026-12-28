import type { FormEvent } from 'react'
import { useDraft } from '@/shared/hooks'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { AmountInput, Button, ErrorBox, Field, Input, Modal } from '@/shared/ui'
import type { GroupLevelDto } from '@/shared/types'
import { totalLessons } from '../lib/groupLevelPayload'

export interface GroupLevelFormValues {
    id?: string
    name: string
    /** Oyiga darslar soni; backendga `× durationInMonths` qilib yuboriladi. */
    lessonsPerMonth: string
    /** Formada ko'rinmaydi: yangi daraja oxiriga tushadi, joyini ▲/▼ bilan o'zgartiriladi. */
    orderNumber: string
    durationInMonths: string
    monthlyFee: string
}

interface GroupLevelFormModalProps {
    mode: 'create' | 'edit'
    initialValues: GroupLevelFormValues
    isSaving: boolean
    error: unknown
    onSubmit: (values: GroupLevelFormValues) => void
    onClose: () => void
    row?: GroupLevelDto | null
}

export function GroupLevelFormModal({
    mode,
    initialValues,
    isSaving,
    error,
    onSubmit,
    onClose,
    row,
}: GroupLevelFormModalProps) {
    const { t } = useT()
    const draft = useDraft(`group-level:${row?.id ?? 'new'}`, initialValues)
    const { value: values, setValue: setValues } = draft
    const total = totalLessons(values.lessonsPerMonth ?? '', values.durationInMonths ?? '')

    function setValue(key: keyof GroupLevelFormValues, value: string) {
        setValues((current) => ({ ...current, [key]: value }))
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        draft.discard()
        onSubmit(values)
    }

    return (
        <Modal
            eyebrow={mode === 'create' ? t('groupLevel.new') : t('groupLevel.edit')}
            title={mode === 'create' ? t('groupLevel.newTitle') : t('groupLevel.editTitle')}
            onClose={onClose}
            draft={draft}
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <Field label={t('groupLevel.name')}>
                    <Input
                        value={values.name}
                        onChange={(event) => setValue('name', event.target.value)}
                    />
                </Field>

                <Field label={t('groupLevel.durationInMonths')}>
                    <Input
                        type="number"
                        min="0"
                        max="60"
                        step="1"
                        value={values.durationInMonths}
                        onChange={(event) => setValue('durationInMonths', event.target.value)}
                    />
                </Field>

                <div className="flex flex-col gap-1.5">
                    <Field label={t('groupLevel.lessonsPerMonth')}>
                        <Input
                            type="number"
                            min="0"
                            max="100"
                            step="1"
                            value={values.lessonsPerMonth ?? ''}
                            onChange={(event) => setValue('lessonsPerMonth', event.target.value)}
                        />
                    </Field>
                    {/* Backendga jami son ketadi — administrator nimani saqlayotganini ko'rib tursin. */}
                    {total > 0 && (
                        <p className="text-xs text-fg-muted">{t('groupLevel.totalLessons', { count: total })}</p>
                    )}
                </div>

                <Field label={t('groupLevel.monthlyFee')}>
                    <AmountInput
                        value={values.monthlyFee}
                        suffix={t('transaction.currency')}
                        onChange={(next) => setValue('monthlyFee', next)}
                    />
                </Field>

                {row && <p className="text-[0.72rem] leading-snug text-fg-faint">ID: {row.id}</p>}

                {error != null && <ErrorBox>{errorMessage(error)}</ErrorBox>}

                <div className="mt-1 flex justify-end gap-2.5">
                    <Button
                        onClick={() => {
                            draft.discard()
                            onClose()
                        }}
                    >
                        {t('common.cancel')}
                    </Button>
                    <Button type="submit" variant="primary" disabled={isSaving}>
                        {isSaving ? t('common.saving') : t('common.save')}
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
