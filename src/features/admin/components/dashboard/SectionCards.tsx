import { useT } from '@/shared/i18n'
import type { EntityConfig, EntityKey } from '../../types'
import type { GroupSummary } from '../../lib/groupTrend'
import { space, text } from '../../lib/dashboardTheme'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card'

interface SectionCardsProps {
    entities: EntityConfig[]
    counts: Partial<Record<EntityKey, number | null | undefined>>
    /** Guruhlar ro'yxati hali kelmagan bo'lsa — `undefined`. */
    summary?: GroupSummary
}

/**
 * Tepadagi KPI kartalar (dashboard-01 `SectionCards`).
 * `null` — sonini o'qib bo'lmadi ("—"), `undefined` — yuklanmoqda ("···").
 * O'sish foizi ataylab yo'q: backend dinamikani bermaydi, o'ylab topilmaydi.
 */
export function SectionCards({ entities, counts, summary }: SectionCardsProps) {
    const { t } = useT()

    function footnote(key: EntityKey): string {
        if (key === 'groups' && summary) return t('dashboard.kpi.activeGroups', { count: summary.active })
        if (key === 'students' && summary) return t('dashboard.kpi.activeStudents', { count: summary.students })
        return t('dashboard.kpi.total')
    }

    return (
        <div className={`grid grid-cols-2 xl:grid-cols-4 ${space.section}`}>
            {entities.map((entity) => {
                const value = counts[entity.key]
                return (
                    <Card key={entity.key} className={`py-4 lg:py-6 ${space.inline}`}>
                        <CardHeader>
                            <CardDescription className={text.body}>{t(entity.pluralKey)}</CardDescription>
                            <CardTitle className={`${text.metric} text-fg`}>
                                {value === null ? '—' : (value ?? '···')}
                            </CardTitle>
                        </CardHeader>
                        <CardFooter className={text.caption}>{footnote(entity.key)}</CardFooter>
                    </Card>
                )
            })}
        </div>
    )
}
