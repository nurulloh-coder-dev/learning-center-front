import type { ReactNode } from 'react'
import type { NavSection } from '@/shared/ui'
import { space } from '../../lib/dashboardTheme'
import { SidebarInset, SidebarProvider } from '../ui/sidebar'
import { DashboardSidebar } from './DashboardSidebar'
import { SiteHeader } from './SiteHeader'

interface DashboardLayoutProps {
    title: string
    nav: NavSection[]
    token: string
    theme?: string
    toggleTheme?: () => void
    onSignOut: () => void
    children: ReactNode
}

/**
 * shadcn dashboard-01 karkasi: chapda sidebar, o'ngda "inset" kontent.
 * Hozircha faqat admin dashboard'ida — qolgan sahifalar `AppShell` da
 * qoladi, jamoa ko'rib chiqqach qaror qilinadi.
 */
export function DashboardLayout({ title, nav, children, ...header }: DashboardLayoutProps) {
    return (
        <SidebarProvider>
            <DashboardSidebar nav={nav} />
            <SidebarInset className="min-w-0">
                <SiteHeader title={title} {...header} />
                <main className={`flex flex-1 flex-col ${space.page} ${space.section}`}>{children}</main>
            </SidebarInset>
        </SidebarProvider>
    )
}
