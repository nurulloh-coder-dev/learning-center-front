import { useMemo, useState, type ComponentProps, type ReactNode } from 'react'
import { useIsDesktop } from '@/shared/hooks/useIsDesktop'
import { cn } from '@/shared/lib'
import { MenuIcon } from './icons'
import { Sheet } from './Sheet'
import { readSidebarOpen, SidebarContext, useSidebar, writeSidebarOpen, type SidebarContextValue } from './sidebarContext'

/**
 * shadcn/ui `sidebar` ning bizga kerakli qismi: kompyuterda yig'iladigan
 * ustun, telefonda drawer.
 */
export function SidebarProvider({ children }: { children: ReactNode }) {
    const isDesktop = useIsDesktop()
    const [open, setOpen] = useState(readSidebarOpen)
    const [openMobile, setOpenMobile] = useState(false)
    const value = useMemo<SidebarContextValue>(
        () => ({
            open,
            openMobile,
            setOpenMobile,
            toggle: () => {
                if (!isDesktop) return setOpenMobile((current) => !current)
                writeSidebarOpen(!open)
                setOpen(!open)
            },
        }),
        [open, openMobile, isDesktop]
    )

    return (
        <SidebarContext.Provider value={value}>
            <div className="flex min-h-screen bg-surface">{children}</div>
        </SidebarContext.Provider>
    )
}

export function Sidebar({ title, children }: { title: string; children: ReactNode }) {
    const isDesktop = useIsDesktop()
    const { open, openMobile, setOpenMobile } = useSidebar()

    if (!isDesktop) {
        return (
            <Sheet open={openMobile} onOpenChange={setOpenMobile} title={title} className="bg-sidebar text-sidebar-fg">
                {children}
            </Sheet>
        )
    }

    return (
        <aside
            // Yig'ilganda bandlar ekranda yo'q — klaviatura ham ularga tushmasin.
            inert={!open}
            className={cn(
                // Kenglik animatsiya qilinmaydi: har kadrda grafik va jadval qayta o'lchanib, sahifa qotardi.
                'sticky top-0 h-screen shrink-0 overflow-hidden bg-sidebar text-sidebar-fg',
                open ? 'w-64' : 'w-0'
            )}
        >
            <div className="flex h-full w-64 flex-col">{children}</div>
        </aside>
    )
}

export function SidebarTrigger({ label }: { label: string }) {
    const isDesktop = useIsDesktop()
    const { open, openMobile, toggle } = useSidebar()
    return (
        <button
            type="button"
            aria-label={label}
            aria-expanded={isDesktop ? open : openMobile}
            onClick={toggle}
            className="-ml-2 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-fg-muted hover:bg-surface-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-brand"
        >
            <MenuIcon size={22} />
        </button>
    )
}

interface SidebarMenuButtonProps extends ComponentProps<'button'> {
    isActive?: boolean
}

export function SidebarMenuButton({ isActive = false, className, ...props }: SidebarMenuButtonProps) {
    return (
        <button
            type="button"
            aria-current={isActive ? 'page' : undefined}
            className={cn(
                'flex min-h-11 w-full cursor-pointer items-center gap-4 rounded-xl px-4 text-left text-sm font-medium transition-colors duration-150 lg:min-h-10',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sidebar-fg disabled:cursor-not-allowed disabled:opacity-40',
                isActive ? 'bg-brand text-brand-fg' : 'text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-fg',
                className
            )}
            {...props}
        />
    )
}
