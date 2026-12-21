import { useT } from '@/shared/i18n'
import { LocaleSwitch, ProfileMenu, ThemeToggle } from '@/shared/ui'
import { space, text } from '../../lib/dashboardTheme'
import { Separator } from '../ui/separator'
import { SidebarTrigger } from '../ui/sidebar'

interface SiteHeaderProps {
    title: string
    token: string
    theme?: string
    toggleTheme?: () => void
    onSignOut: () => void
}

/** dashboard-01 tepa paneli: menyu tugmasi, sarlavha, o'ngda til/tema/profil. */
export function SiteHeader({ title, token, theme, toggleTheme, onSignOut }: SiteHeaderProps) {
    const { t } = useT()

    return (
        <header className={`flex h-14 shrink-0 items-center border-b border-border-base px-4 lg:px-6 ${space.inline}`}>
            <SidebarTrigger className="-ml-1" aria-label={t('nav.group.sections')} />
            <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-4" />
            <h1 className={`${text.title} truncate text-fg`}>{title}</h1>
            <div className={`ml-auto flex items-center ${space.inline}`}>
                <div className="hidden sm:block">
                    <LocaleSwitch />
                </div>
                {toggleTheme && <ThemeToggle theme={theme} toggleTheme={toggleTheme} />}
                <ProfileMenu token={token} onSignOut={onSignOut} />
            </div>
        </header>
    )
}
