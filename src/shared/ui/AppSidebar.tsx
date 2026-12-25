import { useState, type ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { ChevronDownIcon } from './icons'
import type { NavSection } from './navTypes'
import { Sidebar, SidebarMenuButton } from './Sidebar'
import { useSidebar } from './sidebarContext'

interface AppSidebarProps {
    sections: NavSection[]
    /** Menyu ostidagi kartochka (sahifaga xos, masalan "Bugungi darslar"). */
    footer?: ReactNode
}

/** Chap menyu: tepada logotip, ostida guruhlangan bandlar; sarlavhali guruh yig'iladi. */
export function AppSidebar({ sections, footer }: AppSidebarProps) {
    const { t } = useT()
    const { setOpenMobile } = useSidebar()
    const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
    // Bo'lim bitta bo'lsa sarlavha hech narsani ajratmaydi — faqat shovqin.
    const showLabels = sections.length > 1
    const closeDrawer = () => setOpenMobile(false)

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
                {sections.map((section) => {
                    const hasLabel = showLabels && Boolean(section.label)
                    const isCollapsed = hasLabel && collapsed[section.key] === true
                    return (
                        <div key={section.key} className="flex flex-col gap-1">
                            {hasLabel && (
                                <button
                                    type="button"
                                    aria-expanded={!isCollapsed}
                                    onClick={() => setCollapsed((current) => ({ ...current, [section.key]: !isCollapsed }))}
                                    className="flex cursor-pointer items-center justify-between rounded-lg px-4 py-1 text-xs font-medium text-sidebar-muted hover:text-sidebar-fg focus-visible:outline-2 focus-visible:outline-sidebar-fg"
                                >
                                    {section.label}
                                    <span className={cn('transition-transform', isCollapsed && '-rotate-90')}>
                                        <ChevronDownIcon size={16} />
                                    </span>
                                </button>
                            )}
                            {!isCollapsed &&
                                section.items.map((item) => (
                                    <SidebarMenuButton
                                        key={item.key}
                                        isActive={item.active}
                                        disabled={item.disabled}
                                        onClick={() => {
                                            item.onClick()
                                            closeDrawer()
                                        }}
                                    >
                                        {item.icon && <span className="shrink-0">{item.icon}</span>}
                                        <span className="flex-1 truncate">{item.label}</span>
                                        {item.dot && (
                                            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-danger" />
                                        )}
                                    </SidebarMenuButton>
                                ))}
                        </div>
                    )
                })}
            </nav>

            {/* Kartochkadagi tugma bosilsa telefondagi drawer ham yopiladi —
                bosish shu yerga ko'tariladi, kartochka drawer haqida bilmaydi. */}
            {footer && (
                <div className="shrink-0 p-4" onClick={closeDrawer}>
                    {footer}
                </div>
            )}
        </Sidebar>
    )
}
