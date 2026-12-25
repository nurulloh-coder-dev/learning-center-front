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

const STORAGE_KEY = 'alia.sidebarOpen'

/**
 * Yig'ilgan holat eslab qolinadi: har sahifa o'z karkasini chizadi, busiz
 * menyu har o'tishda qayta ochilib ketardi. Xotira yopiq bo'lsa — ochiq.
 */
export function readSidebarOpen(): boolean {
    try {
        return localStorage.getItem(STORAGE_KEY) !== 'false'
    } catch {
        return true
    }
}

export function writeSidebarOpen(open: boolean) {
    try {
        localStorage.setItem(STORAGE_KEY, String(open))
    } catch {
        // Xotira yopiq (maxfiy rejim) — holat shu sahifada baribir ishlaydi.
    }
}
