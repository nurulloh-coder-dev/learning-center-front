import { useT } from '@/shared/i18n'
import { StatCard } from '@/shared/ui'
import type { GroupStatsDto } from '@/shared/types'
import { KPIS, PENDING_KPIS } from '../lib/kpis'

function KpiCard({ label, value }: { label: string; value: number | undefined }) {
    return <StatCard compact label={label} value={value ?? '—'} muted={value === undefined} />
}

/**
 * O'qituvchi ko'rsatkichlari — uning BARCHA guruhlari bo'yicha birga.
 *
 * Backend `groupId` qabul qilmaydi, shuning uchun bu pastdagi tanlangan
 * guruhga emas, umumiy manzaraga tegishli. Sarlavha shuni aytib turadi,
 * aks holda o'qituvchi raqamlarni tanlangan guruhniki deb o'ylaydi.
 */
export function KpiRow({ stats }: { stats: GroupStatsDto | null }) {
    const { t } = useT()

    return (
        <section className="mb-5">
            <p className="mb-2 text-xs text-fg-faint">{t('kpi.allGroups')}</p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-7">
                {KPIS.map((kpi) => (
                    <KpiCard key={kpi.labelKey} label={t(kpi.labelKey)} value={stats ? kpi.value(stats) : undefined} />
                ))}
                {PENDING_KPIS.map((kpi) => (
                    <KpiCard key={kpi.labelKey} label={t(kpi.labelKey)} value={undefined} />
                ))}
            </div>
        </section>
    )
}
