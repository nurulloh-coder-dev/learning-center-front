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
 * Guruh tanlash — har o'lchamda bitta "pill" qatori, kartasiz. Telefonda
 * qator suriladi va o'ng cheti xiralashadi (davomi borligi ko'rinsin).
 * Kun filtri boshqa shakl (kapsula) — ikkita bir xil tugmalar qatori
 * qaysi biri nima ekanini chalkashtirardi. U faqat backend `dayType`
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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
                role="tablist"
                aria-label={t('teacher.switchGroup')}
                className="-mr-4 flex min-w-0 snap-x gap-2 overflow-x-auto pr-4 [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,black_85%,transparent)] sm:mr-0 sm:flex-wrap sm:pr-0 [&::-webkit-scrollbar]:hidden"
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

            {dayFilter && onDayFilterChange && (
                <SegmentedControl<DayFilter>
                    label={t('teacher.allDays')}
                    value={dayFilter}
                    onChange={onDayFilterChange}
                    options={FILTERS.map((value) => ({ value, label: filterLabel[value] }))}
                    className="self-start sm:self-auto"
                />
            )}
        </div>
    )
}
