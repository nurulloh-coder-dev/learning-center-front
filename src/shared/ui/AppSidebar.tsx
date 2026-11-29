import { useState, type ReactNode } from 'react'
import { cn } from '@/shared/lib'
import { ChevronDownIcon } from './icons'
import type { NavItem, NavSection } from './navTypes'

interface AppSidebarProps {
    sections: NavSection[]
    /** Band bosilgandan keyin (telefonda yon menyuni yopish uchun). */
    onNavigate?: () => void
    /** Menyu ostidagi kartochka (sahifaga xos, masalan "Bugungi darslar"). */
    footer?: ReactNode
}

/**
 * Chap menyu — Atoyo ERP namunasidagidek: tepada logotip, ostida
 * guruhlangan bandlar, sarlavhali guruh yig'iladi. Faol band — to'liq rangli
 * kapsula (light: ko'k, dark: moviy→binafsha).
 */
export function AppSidebar({ sections, onNavigate, footer }: AppSidebarProps) {
    const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
    // Bo'lim bitta bo'lsa sarlavha hech narsani ajratmaydi — faqat shovqin.
    const showLabels = sections.length > 1

    function renderItem(item: NavItem) {
        return (
            <button
                key={item.key}
                type="button"
                disabled={item.disabled}
                aria-current={item.active ? 'page' : undefined}
                onClick={() => {
                    item.onClick()
                    onNavigate?.()
                }}
                className={cn(
                    // Kompas menyu bandi: 14×10px, radius 12px; telefonda 44px (barmoq uchun).
                    'flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-all duration-200 max-lg:min-h-11',
                    'disabled:cursor-not-allowed disabled:opacity-40',
                    item.active
                        ? 'bg-linear-to-r from-brand to-brand-2 font-medium text-brand-fg shadow-lg shadow-brand/20'
                        : 'font-medium text-fg-muted hover:translate-x-1 hover:bg-surface-hover hover:text-fg'
                )}
            >
                {item.icon && (
                    <span className={cn('shrink-0', item.active ? 'text-brand-fg' : 'text-fg-faint')}>{item.icon}</span>
                )}
                <span className="flex-1 truncate">{item.label}</span>
                {item.dot && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-danger" />}
            </button>
        )
    }

    return (
        <div className="flex h-full flex-col">
            <div className="mb-10 flex items-center gap-3 px-6 pt-7">
                <img src="/app-logo.png" alt="" className="size-8 shrink-0" />
                <span className="text-lg font-semibold tracking-tight text-sidebar-fg">A.L.I.A.</span>
            </div>

            <nav className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 pb-7">
                {sections.map((section) => {
                    const hasLabel = showLabels && Boolean(section.label)
                    const isCollapsed = hasLabel && collapsed[section.key] === true
                    return (
                        <div key={section.key} className="flex flex-col gap-2">
                            {hasLabel && (
                                <button
                                    type="button"
                                    aria-expanded={!isCollapsed}
                                    onClick={() => setCollapsed((current) => ({ ...current, [section.key]: !isCollapsed }))}
                                    className="flex cursor-pointer items-center justify-between px-3 pb-1 text-xs font-medium text-fg-faint hover:text-fg-muted"
                                >
                                    {section.label}
                                    <span className={cn('transition-transform', isCollapsed && '-rotate-90')}>
                                        <ChevronDownIcon size={16} />
                                    </span>
                                </button>
                            )}
                            {!isCollapsed && section.items.map(renderItem)}
                        </div>
                    )
                })}
            </nav>

            {/* Kartochkadagi tugma bosilsa telefondagi drawer ham yopiladi —
                bosish shu yerga ko'tariladi, kartochka drawer haqida bilmaydi. */}
            {footer && (
                <div className="shrink-0 px-6 pb-7" onClick={onNavigate}>
                    {footer}
                </div>
            )}
        </div>
    )
}
