import { useT } from '@/shared/i18n'
import { Avatar, Panel } from '@/shared/ui'
import { text } from '@/shared/ui/themeClasses'
import type { GroupDto, UserDto } from '@/shared/types'

interface ProfileHeaderProps {
    user: UserDto
    /** Tanlangan guruh — bo'lmasa daraja/guruh bloki bo'sh chiziladi. */
    group?: GroupDto
}

/** Panelning yuqori qismi: avatar, ism, telefon; o'ngda daraja va guruh. */
export function ProfileHeader({ user, group }: ProfileHeaderProps) {
    const { t } = useT()

    return (
        <Panel className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-4">
                <Avatar name={user.fullName} src={user.imageUrl} size="lg" fallback="silhouette" />
                <div className="min-w-0">
                    <h2 className={`${text.heading} truncate`}>{user.fullName || '—'}</h2>
                    <p className={text.body}>{user.phone || '—'}</p>
                </div>
            </div>

            <dl className="grid w-full grid-cols-2 gap-4 max-sm:border-t max-sm:border-border-base max-sm:pt-4 sm:flex sm:w-auto sm:gap-6">
                <div>
                    <dt className={text.caption}>{t('student.levelLabel')}</dt>
                    <dd className="mt-1 text-sm font-medium text-fg">{group?.level?.name || '—'}</dd>
                </div>
                <div>
                    <dt className={text.caption}>{t('student.groupLabel')}</dt>
                    <dd className="mt-1 text-sm font-medium text-fg">{group?.name || '—'}</dd>
                </div>
            </dl>
        </Panel>
    )
}
