import { useT } from '@/shared/i18n'
import { Input, PhoneInput, Select, type SelectOption } from '@/shared/ui'
import type { FormField } from '../types'
import { SearchableSelect } from './SearchableSelect'
import { TimeWheel } from './TimeWheel'

interface FormFieldControlProps {
    field: FormField
    value: unknown
    /** Faqat `select` uchun: tarjima qilingan yoki serverdan kelgan variantlar. */
    options: SelectOption[]
    /** Berilsa — tanlagich shu qiymat bilan qulflanadi (yagona filial). */
    lockedValue?: string
    disabled: boolean
    /** `select` dagi bo'sh variant matni; berilmasa "— Tanlang —". */
    placeholder?: string
    onChange: (value: string) => void
}

/** Maydon nomi; majburiy bo'lsa yulduzcha (ekran o'quvchi nomga qo'shmaydi). */
export function FieldLabel({ field }: { field: FormField }) {
    const { t } = useT()
    return (
        <>
            {t(field.labelKey)}
            {field.required && (
                <span aria-hidden="true" className="ml-0.5 text-danger">
                    *
                </span>
            )}
        </>
    )
}

/** Konfiguratsiyadagi bitta maydonning boshqaruv elementi (`multiselect` dan tashqari). */
export function FormFieldControl({
    field,
    value,
    options,
    lockedValue,
    disabled,
    placeholder,
    onChange,
}: FormFieldControlProps) {
    const { t } = useT()
    const text = typeof value === 'string' ? value : ''

    if (field.type === 'select' && field.searchable) {
        return (
            <SearchableSelect
                options={options}
                value={text}
                onChange={onChange}
                placeholder={t('field.searchPlaceholder')}
                emptyText={t('field.searchEmpty')}
                disabled={disabled}
            />
        )
    }

    if (field.type === 'select') {
        const locked = lockedValue !== undefined
        return (
            <Select
                placeholder={placeholder ?? t('field.select')}
                options={options}
                disabled={locked || disabled}
                value={locked ? lockedValue : text}
                onChange={(event) => onChange(event.target.value)}
            />
        )
    }

    if (field.type === 'time') {
        return <TimeWheel label={t(field.labelKey)} value={text} onChange={onChange} />
    }

    if (field.type === 'tel') {
        return <PhoneInput disabled={disabled} value={text} onChange={onChange} />
    }

    return (
        <Input
            type={field.type}
            disabled={disabled}
            value={
                typeof value === 'object' && value !== null
                    ? JSON.stringify(value)
                    : ((value as string | number | undefined) ?? '')
            }
            onChange={(event) => onChange(event.target.value)}
        />
    )
}
