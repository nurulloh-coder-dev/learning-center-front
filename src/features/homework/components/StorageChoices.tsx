import { useT } from '@/shared/i18n'
import type { CourseDto, GroupLevelNameDto } from '@/shared/types'
import { ChoiceCanvas, ChoiceCard } from './ChoiceCanvas'

/** Kurs nomining bosh harflari — kartadagi belgi uchun. */
function initials(name: string) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?'
}

export function StorageCourses({ courses, onPick }: { courses: CourseDto[]; onPick: (id: string) => void }) {
    const { t } = useT()
    if (courses.length === 0) {
        return <p className="rounded-card border border-dashed border-border-strong px-6 py-12 text-center text-sm text-fg-muted">{t('hw.storage.noCourses')}</p>
    }
    return (
        <ChoiceCanvas label={t('hw.storage.pickCourse')}>
            {courses.map((c) => (
                <ChoiceCard key={c.id} title={c.name} mark={initials(c.name)} onClick={() => onPick(c.id)}
                    subtitle={t('hw.storage.levelCount', { count: c.levels.length })}
                    active={c.levels.length > 0} status={t('hw.storage.open')} />
            ))}
        </ChoiceCanvas>
    )
}

export function StorageLevels({ levels, counts, onPick }: {
    levels: GroupLevelNameDto[]
    counts: Map<string, number>
    onPick: (id: string) => void
}) {
    const { t } = useT()
    if (levels.length === 0) {
        return <p className="rounded-card border border-dashed border-border-strong px-6 py-12 text-center text-sm text-fg-muted">{t('hw.storage.noLevels')}</p>
    }
    return (
        <ChoiceCanvas label={t('hw.storage.pickLevel')}>
            {levels.map((l) => {
                const n = counts.get(l.id) ?? 0
                return (
                    <ChoiceCard key={l.id} title={l.name} mark={initials(l.name)} onClick={() => onPick(l.id)}
                        active={n > 0} status={n > 0 ? t('hw.storage.hwCount', { count: n }) : t('hw.storage.empty')} />
                )
            })}
        </ChoiceCanvas>
    )
}
