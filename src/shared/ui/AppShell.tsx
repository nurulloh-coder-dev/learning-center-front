import { useContext, useState, type ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { AppSidebar } from './AppSidebar'
import { Brand } from './Brand'
import { MenuIcon } from './icons'
import { LocaleSwitch } from './LocaleSwitch'
import { AppNavContext, type NavSection } from './navTypes'
import { ProfileMenu } from './ProfileMenu'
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
    children: ReactNode
}

/**
 * Barcha ekranlar uchun umumiy karkas (Atoyo ERP namunasi): chapda butun
 * balandlikdagi menyu, o'ngda oq tepa panel va kontent. Telefonda menyu
 * gamburger tugmasi bilan yon tomondan chiqadi.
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
    children,
}: AppShellProps) {
    const { t } = useT()
    const globalNav = useContext(AppNavContext)
    const [drawerOpen, setDrawerOpen] = useState(false)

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
        // Fon: kompasdagi ikki yengil radial dog' (sky va indigo, 12%) — DESIGN.md → Ranglar.
        <div className="flex min-h-screen bg-surface bg-[radial-gradient(circle_at_top,color-mix(in_srgb,var(--brand)_12%,transparent),transparent_35%),radial-gradient(circle_at_85%_20%,color-mix(in_srgb,var(--brand-2)_12%,transparent),transparent_30%)]">
            {hasSidebar && (
                <aside className="sticky top-0 hidden h-screen w-70 shrink-0 border-r border-border-base bg-sidebar/70 backdrop-blur-xl lg:block">
                    <AppSidebar sections={sections} footer={sidebarFooter} />
                </aside>
            )}

            {hasSidebar && drawerOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label={t('common.close')}
                        onClick={() => setDrawerOpen(false)}
                        className="absolute inset-0 cursor-default bg-black/45"
                    />
                    <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-sidebar shadow-[var(--shadow-pop)]">
                        <AppSidebar
                            sections={sections}
                            footer={sidebarFooter}
                            onNavigate={() => setDrawerOpen(false)}
                        />
                    </aside>
                </div>
            )}

            {/* `min-w-0` shart: busiz keng jadval flex elementni cho'zib yuboradi */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 border-b border-border-base bg-surface-card/80 backdrop-blur-xl">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-3 sm:px-7 sm:py-4 lg:px-10">
                        <div className="flex min-w-0 items-center gap-3">
                            {hasSidebar && (
                                <button
                                    type="button"
                                    // "Menyu" — profil tugmasining nomi; bu bo'limlar ro'yxati
                                    aria-label={t('nav.group.sections')}
                                    aria-expanded={drawerOpen}
                                    onClick={() => setDrawerOpen(true)}
                                    className="-ml-1.5 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-fg-muted hover:bg-surface-hover lg:hidden"
                                >
                                    <MenuIcon size={22} />
                                </button>
                            )}
                            {/* Kompyuterda logotip chap menyuda — tepada takrorlanmaydi */}
                            {!hasSidebar && <Brand />}
                            {!hasSidebar && <span aria-hidden="true" className="h-5 w-px bg-border-base" />}
                            <div className="min-w-0">
                                {/* Kompas: kichik ustki yozuv + katta sarlavha. */}
                                <p className="hidden text-xs tracking-wide text-fg-muted uppercase sm:block">{t('shell.eyebrow')}</p>
                                <p className="truncate text-lg font-semibold tracking-tight text-fg sm:text-2xl">{subtitle}</p>
                            </div>
                        </div>

                        {actions && (
                            <div className="order-last -mx-px flex w-full gap-2 overflow-x-auto [scrollbar-width:none] lg:order-none lg:ml-auto lg:w-auto [&::-webkit-scrollbar]:hidden">
                                {actions}
                            </div>
                        )}

                        {/* Kompasdagidek: til, tema, profil. Telefonda til profil
                            menyusiga o'tadi — sarlavhaga joy qolsin. */}
                        <div className={cn('ml-auto flex shrink-0 items-center gap-2', actions != null && 'lg:ml-0')}>
                            <div className="hidden sm:block">
                                <LocaleSwitch />
                            </div>
                            {toggleTheme && <ThemeToggle theme={theme} toggleTheme={toggleTheme} />}
                            <ProfileMenu token={token} onSignOut={onSignOut} />
                        </div>
                    </div>

                    {secondary && <div className="px-4 pb-2.5 sm:px-7 lg:px-10">{secondary}</div>}
                </header>

                <main className={cn('flex-1 p-4 pb-16 sm:p-7 lg:p-10', mainClassName)}>{children}</main>
            </div>
        </div>
    )
}
