import { useT } from '@/shared/i18n'
import type { GroupStatsDto } from '@/shared/types'
import { KPIS } from '../lib/kpis'

/**
 * Barcha guruhlar bo'yicha ko'rsatkichlar — bitta matn qatori, kartasiz.
 *
 * Ilgari har raqam o'z kartochkasida edi (7 ta quti, ikkitasida "—").
 * O'qituvchi uchun bu ikkinchi darajali ma'lumot: sahifa pastida bir
 * qarashda o'qiladigan qator yetarli. Backend hisoblamaydiganlari
 * (`PENDING_KPIS`) chiqmaydi.
 */
export function KStatsSection({ stats }: { stats: GroupStatsDto | null }) {
    const { t } = useT()
    // Qiymati kelmaganini "0" deb ko'rsatmaymiz — "hech kim yo'q" deb o'qiladi.
    const items = stats
        ? KPIS.map((kpi) => ({ key: kpi.labelKey, label: t(kpi.labelKey), value: kpi.value(stats) })).filter(
              (item) => item.value !== undefined
          )
        : []
    if (items.length === 0) return null

    return (
        <footer className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-border-base pt-4 text-sm text-fg-muted">
            <span>{t('kpi.allGroups')}:</span>
            {items.map((item) => (
                <span key={item.key}>
                    {item.label} <span className="font-semibold text-fg tabular-nums">{item.value}</span>
                </span>
            ))}
        </footer>
    )
}
