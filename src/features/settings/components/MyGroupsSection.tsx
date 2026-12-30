import { useSession } from '@/app/providers/useAuth'
import { errorMessage } from '@/shared/api'
import { useActiveGroup } from '@/shared/hooks'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Badge, Button, ErrorBox, Panel } from '@/shared/ui'
import { SettingsSection } from './SettingsSection'

/**
 * O'quvchining guruhlari — har biriga bitta karta. Bir nechta guruhda hozirgisi
 * belgilanadi, qolganlarida "Shu guruhga o'tish" bor: paneldagi uy vazifasi va
 * davomat shu guruh bo'yicha ko'rsatiladi. Bitta guruhda belgi ham, tugma ham
 * yo'q — o'quvchini chalg'itmaslik uchun; guruh `groupId` si baribir yuboriladi.
 */
export function MyGroupsSection() {
    const { t } = useT()
    const session = useSession()
    const { groups, isLoading, error, activeGroupId, switchGroup } = useActiveGroup(session.token, session.claims)

    if (isLoading || (!error && groups.length === 0)) return null

    const many = groups.length > 1

    return (
        <SettingsSection title={t(many ? 'settings.myGroups' : 'settings.myGroup')}
            description={t(many ? 'settings.myGroupsHint' : 'settings.myGroupHint')}>
            {error ? <ErrorBox>{errorMessage(error)}</ErrorBox> : (
                <ul className="grid gap-3 sm:grid-cols-2">
                    {groups.map((group) => {
                        const active = group.groupId === activeGroupId
                        return (
                            <li key={group.groupId}>
                                <Panel className={cn('flex h-full flex-col gap-3 p-4', many && active && 'border-accent ring-1 ring-accent')}>
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="min-w-0 truncate font-display text-base font-semibold text-fg">{group.groupName || '—'}</h3>
                                        {group.levelName && <Badge tone="accent">{group.levelName}</Badge>}
                                    </div>
                                    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                                        <dt className="text-fg-faint">{t('settings.groupTeacher')}</dt>
                                        <dd className="truncate text-fg">{group.teacherName || '—'}</dd>
                                        <dt className="text-fg-faint">{t('settings.groupRoom')}</dt>
                                        <dd className="truncate text-fg">{group.room || '—'}</dd>
                                        <dt className="text-fg-faint">{t('settings.currentLesson')}</dt>
                                        <dd className="font-mono text-fg">{group.currentLesson ?? t('settings.noLessonYet')}</dd>
                                    </dl>
                                    {many && (
                                        <div className="mt-auto pt-1">
                                            {active ? (
                                                <Badge tone="success">{t('settings.activeGroup')}</Badge>
                                            ) : (
                                                <Button size="sm" className="w-full" onClick={() => switchGroup(group.groupId)}>
                                                    {t('settings.switchGroup')}
                                                </Button>
                                            )}
                                        </div>
                                    )}
                                </Panel>
                            </li>
                        )
                    })}
                </ul>
            )}
        </SettingsSection>
    )
}
