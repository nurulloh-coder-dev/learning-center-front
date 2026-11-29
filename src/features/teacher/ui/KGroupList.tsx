import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { GroupNameDto } from '@/shared/types'
import { SegmentedControl } from '@/shared/ui'
import type { DayFilter } from '../lib/dayParity'
import { k } from './kompasClasses'

interface KGroupListProps {
    groups: GroupNameDto[]
    selectedId: string
    onSelect: (groupId: string) => void
    dayFilter?: DayFilter
    onDayFilterChange?: (value: DayFilter) => void
}

const FILTERS: DayFilter[] = ['all', 'ODD', 'EVEN']

/**
 * Guruhlar: kompyuterda kompas menyusidek ro'yxat, telefonda gorizontal
 * "pill" tasma (kompas mobil menyusi). Kun filtri faqat backend `dayType`
 * bergandagina chiqadi — buni sahifa hal qiladi.
 */
export function KGroupList({ groups, selectedId, onSelect, dayFilter, onDayFilterChange }: KGroupListProps) {
    const { t } = useT()
    const filterLabel: Record<DayFilter, string> = {
        all: t('teacher.allShort'),
        ODD: t('teacher.oddShort'),
        EVEN: t('teacher.evenShort'),
    }

    return (
        <div className="flex flex-col gap-4">
            {/* Filtr — kapsula, guruh "pill"laridan boshqacha ko'rinadi: ikki
                qator bir xil tugmalar qaysi biri nima ekanini chalkashtirardi. */}
            {dayFilter && onDayFilterChange && (
                <SegmentedControl<DayFilter>
                    label={t('teacher.allDays')}
                    value={dayFilter}
                    onChange={onDayFilterChange}
                    options={FILTERS.map((value) => ({ value, label: filterLabel[value] }))}
                    className="self-start"
                />
            )}

            {/* Telefon: tasma. O'ng chet xiralashadi — davomi borligi ko'rinsin. */}
            <div
                role="tablist"
                aria-label={t('teacher.switchGroup')}
                className="-mr-6 flex snap-x gap-2 overflow-x-auto pr-6 [mask-image:linear-gradient(to_right,black_85%,transparent)] [scrollbar-width:none] xl:hidden [&::-webkit-scrollbar]:hidden"
            >
                {groups.map((group) => (
                    <button
                        key={group.id}
                        type="button"
                        role="tab"
                        aria-selected={group.id === selectedId}
                        onClick={() => onSelect(group.id)}
                        className={cn(k.pill, 'snap-start', group.id === selectedId ? k.pillActive : k.pillIdle)}
                    >
                        {group.name}
                    </button>
                ))}
            </div>

            {/* Kompyuter: ro'yxat */}
            <nav aria-label={t('teacher.switchGroup')} className="hidden flex-col gap-2 xl:flex">
                {groups.map((group) => {
                    const isActive = group.id === selectedId
                    return (
                        <button
                            key={group.id}
                            type="button"
                            aria-current={isActive ? 'true' : undefined}
                            onClick={() => onSelect(group.id)}
                            className={cn(k.listItem, isActive ? k.listItemActive : k.listItemIdle)}
                        >
                            <span className="block">{group.name}</span>
                            {group.dayType && (
                                <span className={cn('mt-0.5 block text-xs font-normal', isActive ? 'opacity-80' : 'text-fg-faint')}>
                                    {t(`group.dayType.${group.dayType}`)}
                                </span>
                            )}
                        </button>
                    )
                })}
            </nav>
        </div>
    )
}
