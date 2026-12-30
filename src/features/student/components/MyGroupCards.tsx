import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Badge, Button, ErrorBox, Panel } from '@/shared/ui'
import type { StudentGroupCardDto } from '@/shared/types'

interface MyGroupCardsProps {
    groups: StudentGroupCardDto[]
    activeGroupId: string
    onSwitch: (groupId: string) => void
    isLoading: boolean
    error: unknown
}

/**
 * O'quvchining guruhlari — har biriga bitta karta. Bir nechta guruh bo'lsa,
 * hozirgisi belgilanadi, qolganlarida "Shu guruhga o'tish" tugmasi turadi:
 * uy vazifasi va davomat shu tanlangan guruh bo'yicha ko'rsatiladi.
 */
export function MyGroupCards({ groups, activeGroupId, onSwitch, isLoading, error }: MyGroupCardsProps) {
    const { t } = useT()

    if (error) return <ErrorBox>{errorMessage(error)}</ErrorBox>
    if (isLoading || groups.length === 0) return null

    const many = groups.length > 1

    return (
        <section aria-labelledby="my-groups-title">
            <h2 id="my-groups-title" className="mb-3 font-display text-lg font-semibold text-fg">
                {t(many ? 'student.myGroups' : 'student.group')}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
                {groups.map((group) => {
                    const active = group.groupId === activeGroupId
                    return (
                        <li key={group.groupId}>
                            <Panel
                                className={cn('flex h-full flex-col gap-3 p-4', many && active && 'border-accent ring-1 ring-accent')}>
                                <div className="flex items-start justify-between gap-2">
                                    <h3 className="min-w-0 truncate font-display text-base font-semibold text-fg">{group.groupName || '—'}</h3>
                                    {group.levelName && <Badge tone="accent">{group.levelName}</Badge>}
                                </div>
                                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                                    <dt className="text-fg-faint">{t('student.teacherLabel')}</dt>
                                    <dd className="truncate text-fg">{group.teacherName || '—'}</dd>
                                    <dt className="text-fg-faint">{t('student.roomLabel')}</dt>
                                    <dd className="truncate text-fg">{group.room || '—'}</dd>
                                    <dt className="text-fg-faint">{t('student.currentLesson')}</dt>
                                    <dd className="font-mono text-fg">{group.currentLesson ?? t('student.noLessonYet')}</dd>
                                </dl>
                                {many && (
                                    <div className="mt-auto pt-1">
                                        {active ? (
                                            <Badge tone="success">{t('student.activeGroup')}</Badge>
                                        ) : (
                                            <Button size="sm" className="w-full" onClick={() => onSwitch(group.groupId)}>
                                                {t('student.switchGroup')}
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </Panel>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}
