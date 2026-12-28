import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Button } from '@/shared/ui'

interface FormActionsProps {
    wide: boolean
    isSaving: boolean
    /** To'ldirilmagan majburiy maydonlar nomi — bo'lsa "Saqlash" yopiq. */
    missingLabels: string[]
    onCancel: () => void
}

/**
 * Forma tugmalari. Majburiy maydon bo'sh bo'lsa so'rov umuman yuborilmaydi va
 * nimani to'ldirish kerakligi yoziladi — yopiq tugmaning sababi ko'rinib tursin.
 */
export function FormActions({ wide, isSaving, missingLabels, onCancel }: FormActionsProps) {
    const { t } = useT()
    const blocked = missingLabels.length > 0
    return (
        <div className={cn('flex flex-wrap items-center justify-end gap-2.5', wide ? 'mt-auto pt-2' : 'mt-1')}>
            {blocked && (
                <p className="mr-auto text-xs leading-snug text-fg-muted">
                    {t('field.fillRequired', { fields: missingLabels.join(', ') })}
                </p>
            )}
            <Button onClick={onCancel}>{t('common.cancel')}</Button>
            <Button type="submit" variant="primary" disabled={isSaving || blocked}>
                {isSaving ? t('common.saving') : t('common.save')}
            </Button>
        </div>
    )
}
