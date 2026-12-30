import { useContext, type ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { AppSidebar } from './AppSidebar'
import { Brand } from './Brand'
import { LocaleSwitch } from './LocaleSwitch'
import { AppNavContext, type NavSection } from './navTypes'
import { ProfileMenu } from './ProfileMenu'
import { SidebarProvider, SidebarTrigger } from './Sidebar'
import { space, text } from './themeClasses'
import { ThemeToggle } from './ThemeToggle'

interface AppShellProps {
    subtitle: string
    onSignOut: () => void
    /** `useMe` uchun — profil menyusi shu bilan o'zining ismi va rasmini yuklaydi. */
    token: string
    /** Tema va almashtirish funksiyasi. */
    theme?: string
    toggleTheme?: () => void
    /** Sahifaga xos tugmalar — mobil ekranda alohida qatorga tushadi. */
    actions?: ReactNode
    /** Sarlavha ostidagi qo'shimcha qator (guruh almashtirgich va h.k.). */
    secondary?: ReactNode
    /**
     * Sahifaning o'z bo'limlari (admin: o'quvchilar, o'qituvchilar…). Menyuda
     * umumiy havolalardan (`AppNavContext`) OLDIN turadi; berilsa, umumiy
     * "Bosh sahifa" bandi chiqmaydi — sahifaning o'zi bosh sahifa.
     */
    nav?: NavSection[]
    /** `main` uchun qo'shimcha klasslar (fon gradienti va h.k.). */
    mainClassName?: string
    /** Chap menyu ostidagi kartochka (telefonda drawer ichida ham). */
    sidebarFooter?: ReactNode
    /**
     * Tepadagi (telefonda — profil menyusidagi) til tanlagich. O'quvchi ekranlarida
     * `false`: til sozlamalar sahifasida tanlanadi, bosh sahifada chalg'itmasin.
     */
    showLocaleSwitch?: boolean
    children: ReactNode
}

/**
 * Barcha ekranlar uchun umumiy karkas (shadcn/ui `dashboard-01`): chapda navy
 * menyu, o'ngda tepa panel va kontent. Kompyuterda menyu yig'iladi, telefonda
 * yon tomondan chiqadi.
 *
 * Sahifa tugmalari kompyuterda sarlavha bilan bir qatorda (o'ngda), telefonda
 * pastki tasmada — BIR marta chiziladi, joyi `order` bilan o'zgaradi.
 */
export function AppShell({
    subtitle,
    onSignOut,
    token,
    theme,
    toggleTheme,
    actions,
    secondary,
    nav,
    mainClassName,
    sidebarFooter,
    showLocaleSwitch = true,
    children,
}: AppShellProps) {
    const { t } = useT()
    const globalNav = useContext(AppNavContext)

    const sections: NavSection[] = [
        ...(nav ?? []),
        ...globalNav
            .map((section) => ({
                ...section,
                items: nav?.length ? section.items.filter((item) => item.key !== 'home') : section.items,
            }))
            .filter((section) => section.items.length > 0),
    ]
    const hasSidebar = sections.length > 0

    return (
        <SidebarProvider>
            {hasSidebar && <AppSidebar sections={sections} footer={sidebarFooter} />}

            {/* `min-w-0` shart: busiz keng jadval flex elementni cho'zib yuboradi */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 border-b border-border-base bg-surface-card">
                    <div className="flex min-h-16 flex-wrap items-center gap-2 px-4 py-2 lg:px-6">
                        <div className="flex min-w-0 items-center gap-2">
                            {/* "Menyu" — profil tugmasining nomi; bu bo'limlar ro'yxati */}
                            {hasSidebar && <SidebarTrigger label={t('nav.group.sections')} />}
                            {/* Menyu bo'lsa logotip o'sha yerda — tepada takrorlanmaydi */}
                            {!hasSidebar && <Brand />}
                            {!hasSidebar && <span aria-hidden="true" className="h-5 w-px bg-border-base" />}
                            <h1 className={cn(text.title, 'truncate')}>{subtitle}</h1>
                        </div>

                        {actions && (
                            <div className="order-last flex w-full gap-2 overflow-x-auto [scrollbar-width:none] lg:order-none lg:ml-auto lg:w-auto [&::-webkit-scrollbar]:hidden">
                                {actions}
                            </div>
                        )}

                        {/* Til, tema, profil. Telefonda til profil menyusiga
                            o'tadi — sarlavhaga joy qolsin. */}
                        <div className={cn('ml-auto flex shrink-0 items-center gap-2', actions != null && 'lg:ml-0')}>
                            {showLocaleSwitch && (
                                <div className="hidden sm:block">
                                    <LocaleSwitch />
                                </div>
                            )}
                            {toggleTheme && <ThemeToggle theme={theme} toggleTheme={toggleTheme} />}
                            <ProfileMenu token={token} onSignOut={onSignOut} showLocaleSwitch={showLocaleSwitch} />
                        </div>
                    </div>

                    {secondary && <div className="px-4 pb-2.5 lg:px-6">{secondary}</div>}
                </header>

                <main
                    className={cn(
                        // Juda keng ekranda jadval va grafik cho'zilib ketmasin.
                        'mx-auto w-full max-w-384 flex-1 pb-16',
                        space.page,
                        mainClassName
                    )}
                >
                    {children}
                </main>
            </div>
        </SidebarProvider>
    )
}
