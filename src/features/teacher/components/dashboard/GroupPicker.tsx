import { useT } from '@/shared/i18n'
import type { GroupNameDto } from '@/shared/types'
import { SegmentedControl } from '@/shared/ui'
import type { DayFilter } from '../../lib/dayParity'
import { cn } from '../../lib/utils'

interface GroupPickerProps {
    groups: GroupNameDto[]
    selectedId: string
    onSelect: (groupId: string) => void
    /** Berilmasa kun filtri chiqmaydi (backend `dayType` bermagan). */
    dayFilter?: DayFilter
    onDayFilterChange: (value: DayFilter) => void
}

/** Guruh tanlash qatori. Telefonda suriladi, o'ng cheti xiralashadi — davomi borligi ko'rinsin. */
export function GroupPicker({ groups, selectedId, onSelect, dayFilter, onDayFilterChange }: GroupPickerProps) {
    const { t } = useT()

    return (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div
                role="tablist"
                aria-label={t('teacher.switchGroup')}
                className="-mr-4 flex min-w-0 gap-2 overflow-x-auto pr-4 [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,black_85%,transparent)] sm:mr-0 sm:flex-wrap sm:pr-0 [&::-webkit-scrollbar]:hidden"
            >
                {groups.map((group) => {
                    const isSelected = group.id === selectedId
                    return (
                        <button
                            key={group.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => onSelect(group.id)}
                            className={cn(
                                'min-h-11 shrink-0 cursor-pointer rounded-xl border px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 sm:min-h-9',
                                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                                isSelected
                                    ? 'border-brand bg-accent-soft text-accent-fg'
                                    : 'border-border-base bg-surface-card text-fg-muted hover:border-border-strong hover:text-fg'
                            )}
                        >
                            {group.name}
                        </button>
                    )
                })}
            </div>
            {dayFilter && (
                <SegmentedControl<DayFilter>
                    label={t('teacher.allDays')}
                    value={dayFilter}
                    onChange={onDayFilterChange}
                    className="self-start"
                    options={[
                        { value: 'all', label: t('teacher.allShort') },
                        { value: 'ODD', label: t('teacher.oddShort') },
                        { value: 'EVEN', label: t('teacher.evenShort') },
                    ]}
                />
            )}
        </div>
    )
}
