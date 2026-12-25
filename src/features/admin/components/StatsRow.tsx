import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { StatCard } from '@/shared/ui'
import { space } from '@/shared/ui/themeClasses'
import type { EntityConfig, EntityKey } from '../types'
import { AdminNavIcon } from './AdminSidebar'

interface StatsRowProps {
    entities: EntityConfig[]
    counts: Partial<Record<EntityKey, number | null | undefined>>
}

/**
 * Bo'limlar soni — `/teacher` dagi kartalar bilan bir xil.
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
        <div className={cn('grid grid-cols-2 xl:grid-cols-4', space.section)}>
            {entities.map((entity) => {
                const count = counts[entity.key]
                return (
                    <StatCard
                        key={entity.key}
                        label={t(entity.pluralKey)}
                        value={count === null ? '—' : (count ?? '···')}
                        muted={count == null}
                        icon={<AdminNavIcon navKey={entity.key} />}
                    />
                )
            })}
        </div>
    )
}
