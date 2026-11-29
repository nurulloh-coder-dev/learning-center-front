import { useT } from '@/shared/i18n'
import type { GroupStatsDto } from '@/shared/types'
import { KPIS } from '../lib/kpis'
import { KStat } from './KStat'
import { k } from './kompasClasses'

/**
 * Barcha guruhlar bo'yicha ko'rsatkichlar.
 *
 * "Barcha guruhlaringiz bo'yicha" izohi bir marta, sarlavha yonida — har
 * kartada takrorlansa ko'z faqat shu yozuvga tushardi. Backend hali
 * hisoblamaydigan ko'rsatkichlar (`PENDING_KPIS`) bu yerda chiqmaydi:
 * "—" yozilgan kartochka foydalanuvchiga hech narsa bermaydi.
 */
export function KStatsSection({ stats }: { stats: GroupStatsDto | null }) {
    const { t } = useT()

    return (
        <section aria-labelledby="teacher-stats">
            <header className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 id="teacher-stats" className={k.h2}>
                    {t('teacher.stats')}
                </h2>
                <p className={k.statHint}>{t('kpi.allGroups')}</p>
            </header>
            {/* Grid emas, flex: 5 ta karta 3+2 ga tushganda oxirgi qator
                cho'zilib, o'ngda bo'sh teshik qolmaydi. */}
            <div className="flex flex-wrap gap-4 *:min-w-28 *:flex-1 sm:gap-5">
                {KPIS.map((kpi) => (
                    <KStat key={kpi.labelKey} label={t(kpi.labelKey)} value={stats ? kpi.value(stats) : undefined} />
                ))}
            </div>
        </section>
    )
}
