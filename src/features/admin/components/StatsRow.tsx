import { useT } from '@/shared/i18n'
import type { EntityConfig, EntityKey } from '../types'

interface StatsRowProps {
    entities: EntityConfig[]
    counts: Partial<Record<EntityKey, number | null | undefined>>
}

/**
 * Bo'limlar soni — bitta qator, kartasiz (o'qituvchi paneli bilan bir xil).
 * Ilgari har son o'z kartochkasida, ikonka bilan edi; foydalanuvchi qarori:
 * "kartalar kerak emas, oddiy bo'lsin".
 *
 * `null` — sonini o'qib bo'lmadi ("—"), `undefined` — hali yuklanmoqda ("···").
 * Ikkalasini ajratish muhim: nol emas, xato ekanini ko'rsatish kerak.
 *
 * O'sish foizi ("+8% bu hafta") ataylab yo'q: backend hozircha oylik
 * dinamikani bermaydi, o'ylab topilgan raqam ko'rsatilmaydi.
 */
export function StatsRow({ entities, counts }: StatsRowProps) {
    const { t } = useT()

    return (
        <dl className="mb-6 flex flex-wrap items-baseline gap-x-7 gap-y-2">
            {entities.map((entity) => (
                <div key={entity.key} className="flex items-baseline gap-2">
                    <dt className="text-sm text-fg-muted">{t(entity.pluralKey)}</dt>
                    <dd className="text-xl font-bold tracking-tight text-fg tabular-nums">
                        {counts[entity.key] === null ? '—' : (counts[entity.key] ?? '···')}
                    </dd>
                </div>
            ))}
        </dl>
    )
}
