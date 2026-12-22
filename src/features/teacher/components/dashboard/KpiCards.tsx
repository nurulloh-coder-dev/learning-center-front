import type { ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import type { GroupStatsDto } from '@/shared/types'
import { SignOutIcon, TargetIcon, UserPlusIcon, UsersIcon } from '@/shared/ui'
import { space, text } from '../../lib/dashboardTheme'
import { cn } from '../../lib/utils'
import { Card } from '../ui/card'

interface KpiCardProps {
    label: string
    value: number | undefined
    hint?: string
    icon: ReactNode
    /** Ogohlantirish rangi — faqat haqiqatan e'tibor kerak bo'lganda. */
    warn?: boolean
}

function KpiCard({ label, value, hint, icon, warn = false }: KpiCardProps) {
    return (
        <Card className="flex-row items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col gap-1">
                <p className={text.body}>{label}</p>
                {/* Kelmagan qiymat "0" emas, "—": aks holda "hech kim yo'q" deb o'qiladi. */}
                <p className={text.metric}>{value ?? '—'}</p>
                {hint && <p className={text.caption}>{hint}</p>}
            </div>
            <span
                aria-hidden="true"
                className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-full max-sm:hidden [&>svg]:size-5',
                    warn ? 'bg-warning-soft text-warning-fg' : 'bg-accent-soft text-accent-fg'
                )}
            >
                {icon}
            </span>
        </Card>
    )
}

/**
 * To'rtta asosiy raqam — o'qituvchining BARCHA guruhlari bo'yicha.
 *
 * O'sish foizi ("12% o'tgan oyga nisbatan") yo'q: backend o'tgan davr
 * qiymatini bermaydi, o'ylab topilgan raqam ko'rsatilmaydi.
 */
export function KpiCards({ stats }: { stats: GroupStatsDto | null }) {
    const { t } = useT()
    const total = stats?.totalStudents
    const atRisk = stats?.potentialFailStudents

    return (
        <section className="flex flex-col gap-2">
            {/* Pastda bitta guruh tanlanadi — bu raqamlar uniki deb o'qilmasin. */}
            <h2 className={text.body}>{t('kpi.allGroups')}</h2>
            <div className={cn('grid grid-cols-2 xl:grid-cols-4', space.section)}>
                <KpiCard
                    label={t('kpi.active')}
                    value={stats?.activeStudents}
                    hint={total === undefined ? undefined : t('teacher.kpiOfTotal', { count: total })}
                    icon={<UsersIcon size={20} />}
                />
                <KpiCard label={t('kpi.new')} value={stats?.newStudents} icon={<UserPlusIcon />} />
                <KpiCard
                    label={t('kpi.potentialFail')}
                    value={atRisk}
                    hint={t('teacher.kpiRiskHint')}
                    icon={<TargetIcon size={20} />}
                    warn={Boolean(atRisk)}
                />
                <KpiCard label={t('kpi.lost')} value={stats?.lostStudents} icon={<SignOutIcon size={20} />} />
            </div>
        </section>
    )
}
