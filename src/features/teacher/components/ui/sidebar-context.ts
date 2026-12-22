import { createContext, useContext } from 'react'

export interface SidebarContextValue {
    /** Kompyuterda menyu ochiqmi. */
    open: boolean
    /** Telefonda drawer ochiqmi. */
    openMobile: boolean
    setOpenMobile: (open: boolean) => void
    /** Ekranga qarab kerakli menyuni ochadi yoki yopadi. */
    toggle: () => void
}

export const SidebarContext = createContext<SidebarContextValue | null>(null)

export function useSidebar(): SidebarContextValue {
    const context = useContext(SidebarContext)
    if (!context) throw new Error('useSidebar faqat SidebarProvider ichida ishlaydi')
    return context
}
