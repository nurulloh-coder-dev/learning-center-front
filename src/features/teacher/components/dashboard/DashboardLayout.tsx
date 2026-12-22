import type { ReactNode } from 'react'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { useT } from '@/shared/i18n'
import { LocaleSwitch, ProfileMenu, ThemeToggle } from '@/shared/ui'
import { useLogoPalette } from '../../hooks/useLogoPalette'
import { space, text } from '../../lib/dashboardTheme'
import { cn } from '../../lib/utils'
import { SidebarProvider, SidebarTrigger } from '../ui/sidebar'
import { DashboardSidebar } from './DashboardSidebar'

/**
 * shadcn `dashboard-01` karkasi: chapda navy menyu, o'ngda tepa panel va
 * kontent. Hozircha faqat o'qituvchi sahifasida — qolganlari `AppShell` da.
 */
export function DashboardLayout({ title, children }: { title: string; children: ReactNode }) {
    const { t } = useT()
    const session = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    useLogoPalette()

    return (
        <SidebarProvider>
            <DashboardSidebar />
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-border-base bg-surface-card px-4 lg:px-6">
                    <SidebarTrigger label={t('nav.group.sections')} />
                    <h1 className={cn(text.title, 'truncate')}>{title}</h1>
                    <div className="ml-auto flex shrink-0 items-center gap-2">
                        <div className="hidden sm:block">
                            <LocaleSwitch />
                        </div>
                        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                        <ProfileMenu token={session.token} onSignOut={signOut} />
                    </div>
                </header>
                <main
                    className={cn(
                        // Juda keng ekranda jadval va grafik cho'zilib ketmasin.
                        'mx-auto flex w-full max-w-384 flex-1 flex-col',
                        space.page,
                        space.section
                    )}
                >
                    {children}
                </main>
            </div>
        </SidebarProvider>
    )
}
