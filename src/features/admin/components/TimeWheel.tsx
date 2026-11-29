import { useT } from '@/shared/i18n'
import { WheelColumn } from '@/shared/ui'
import { composeTime, HOURS, MINUTES, snapTime } from '../lib/timeStep'

const HOUR_ITEMS = HOURS.map((hour) => ({ value: hour, label: hour }))
const MINUTE_ITEMS = MINUTES.map((minute) => ({ value: minute, label: minute }))

/**
 * Qiymat bo'sh bo'lsa ko'rsatiladigan vaqt. G'ildirakda "tanlanmagan" holat
 * yo'q; forma yangi guruhga baribir standart vaqt beradi (`forms.ts`).
 */
const FALLBACK = '09:00'

interface TimeWheelProps {
    value: string
    onChange: (value: string) => void
    /** Maydon nomi — ekran o'quvchi "Boshlanish vaqti, soat" deb o'qiydi. */
    label: string
}

/**
 * Soat · daqiqa g'ildiragi — lidlardagi "keyinroq qo'ng'iroq" bilan bir xil.
 *
 * Oddiy `<select>` telefonda 24 qatorli tizim ro'yxatini ochardi. Daqiqa
 * 10 qadamli (`timeStep.ts`): hech bir dars 10:14 da boshlanmaydi.
 * Qiymat — "HH:mm".
 */
export function TimeWheel({ value, onChange, label }: TimeWheelProps) {
    const { t } = useT()
    const [hour = '', minute = ''] = (snapTime(value) || FALLBACK).split(':')

    return (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1 rounded-2xl border border-border-base bg-surface-muted/50 px-2">
            <WheelColumn
                label={`${label}, ${t('field.hour')}`}
                items={HOUR_ITEMS}
                value={hour}
                onChange={(next) => onChange(composeTime(next, minute))}
            />
            <span aria-hidden="true" className="text-lg font-semibold text-fg-muted">
                :
            </span>
            <WheelColumn
                label={`${label}, ${t('field.minute')}`}
                items={MINUTE_ITEMS}
                value={minute}
                onChange={(next) => onChange(composeTime(hour, next))}
            />
        </div>
    )
}
