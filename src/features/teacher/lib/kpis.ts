import type { TranslationKey } from '@/shared/i18n'
import type { GroupStatsDto } from '@/shared/types'

export interface Kpi {
    labelKey: TranslationKey
    value: (stats: GroupStatsDto) => number | undefined
}

export const KPIS: Kpi[] = [
    { labelKey: 'kpi.total', value: (s) => s.totalStudents },
    { labelKey: 'kpi.active', value: (s) => s.activeStudents },
    { labelKey: 'kpi.new', value: (s) => s.newStudents },
    { labelKey: 'kpi.lost', value: (s) => s.lostStudents },
    { labelKey: 'kpi.potentialFail', value: (s) => s.potentialFailStudents },
]

/**
 * Qizil va qora ro'yxat hali hisoblanmaydi (backendda `CAST(0 AS BIGINT)`):
 * "0" emas, "—" ko'rsatiladi — aks holda "muammoli o'quvchi yo'q" deb o'qiladi.
 */
export const PENDING_KPIS: { labelKey: TranslationKey }[] = [{ labelKey: 'kpi.redList' }, { labelKey: 'kpi.blackList' }]
