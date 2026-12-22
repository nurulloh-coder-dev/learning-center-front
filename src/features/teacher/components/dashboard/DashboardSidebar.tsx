import { useContext } from 'react'
import { useT } from '@/shared/i18n'
import { AppNavContext } from '@/shared/ui'
import { Sidebar, SidebarMenuButton } from '../ui/sidebar'
import { useSidebar } from '../ui/sidebar-context'

/** Chap menyu: bandlar `AppShell` dagidek `AppNavContext` dan keladi (rolga qarab). */
export function DashboardSidebar() {
    const { t } = useT()
    const sections = useContext(AppNavContext)
    const { setOpenMobile } = useSidebar()

    return (
        <Sidebar title={t('nav.group.sections')}>
            <div className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border px-4">
                {/* Logotipning ko'k lentasi navy fonda yo'qoladi — oq plitka ustida turadi. */}
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white p-1">
                    <img src="/app-logo.png" alt="" className="size-full" />
                </span>
                <span className="text-base font-bold tracking-tight">A.L.I.A.</span>
            </div>

            <nav className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
                {sections.map((section) => (
                    <div key={section.key} className="flex flex-col gap-1">
                        {/* Bo'lim bitta bo'lsa sarlavha hech narsani ajratmaydi. */}
                        {sections.length > 1 && section.label && (
                            <p className="px-4 py-1 text-xs font-medium text-sidebar-muted">{section.label}</p>
                        )}
                        {section.items.map((item) => (
                            <SidebarMenuButton
                                key={item.key}
                                isActive={item.active}
                                disabled={item.disabled}
                                onClick={() => {
                                    item.onClick()
                                    setOpenMobile(false)
                                }}
                            >
                                {item.icon && <span className="shrink-0">{item.icon}</span>}
                                <span className="flex-1 truncate">{item.label}</span>
                                {item.dot && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-danger" />}
                            </SidebarMenuButton>
                        ))}
                    </div>
                ))}
            </nav>
        </Sidebar>
    )
}
