import { useContext } from 'react'
import { useT } from '@/shared/i18n'
import { AppNavContext, Brand, type NavSection } from '@/shared/ui'
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '../ui/sidebar'

interface DashboardSidebarProps {
    /** Sahifa bo'limlari (o'quvchilar, guruhlar…) — umumiy havolalardan oldin. */
    nav: NavSection[]
}

/**
 * dashboard-01 dagi chap menyu. Umumiy havolalar `AppShell` dagidek
 * `AppNavContext` dan olinadi; "Bosh sahifa" chiqmaydi — shu sahifaning o'zi.
 */
export function DashboardSidebar({ nav }: DashboardSidebarProps) {
    const { t } = useT()
    const globalNav = useContext(AppNavContext)
    const { isMobile, setOpenMobile } = useSidebar()
    const sections: NavSection[] = [
        ...nav,
        ...globalNav.map((section) => ({
            ...section,
            items: section.items.filter((item) => item.key !== 'home'),
        })),
    ]

    return (
        <Sidebar collapsible="offcanvas" variant="inset" mobileTitle={t('nav.group.sections')}>
            <SidebarHeader className="p-4">
                <Brand />
            </SidebarHeader>
            <SidebarContent>
                {sections.map((section) => (
                    <SidebarGroup key={section.key}>
                        {section.label && <SidebarGroupLabel>{section.label}</SidebarGroupLabel>}
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {section.items.map((item) => (
                                    <SidebarMenuItem key={item.key}>
                                        <SidebarMenuButton
                                            isActive={item.active}
                                            disabled={item.disabled}
                                            tooltip={item.label}
                                            onClick={() => {
                                                item.onClick()
                                                // Telefonda bandni bosgach drawer yopilsin.
                                                if (isMobile) setOpenMobile(false)
                                            }}
                                        >
                                            {item.icon}
                                            <span>{item.label}</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ))}
            </SidebarContent>
        </Sidebar>
    )
}
