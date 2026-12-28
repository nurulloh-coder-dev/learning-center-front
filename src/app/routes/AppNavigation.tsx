import { useMemo, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSession } from '@/app/providers/useAuth'
import { useT } from '@/shared/i18n'
import {
    AppNavContext,
    BookOpenIcon,
    CalendarIcon,
    DashboardIcon,
    FolderIcon,
    LayersIcon,
    SettingsIcon,
    TargetIcon,
    WalletIcon,
    type NavItem,
    type NavSection,
} from '@/shared/ui'
import { roleHome } from './roleHome'

/**
 * Rolga qarab umumiy havolalar — har sahifaning chap menyusi pastida.
 *
 * Faqat `AppRoutes` ruxsat bergan marshrutlar: menyuda bor, lekin bosganda
 * "/" ga qaytaradigan band bo'lmasin. Ruxsat ham shu yerda tekshiriladi
 * (`RequirePermission` bilan bir xil qoida).
 */
export function AppNavigation({ children }: { children: ReactNode }) {
    const session = useSession()
    const { t } = useT()
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const sections = useMemo<NavSection[]>(() => {
        const role = session.role
        const can = (permission: 'LEAD_MANAGEMENT' | 'INVOICE_MANAGEMENT') =>
            role !== 'ADMINISTRATOR' || session.permissions.includes(permission)
        const link = (key: string, path: string, label: string, icon: ReactNode): NavItem => ({
            key,
            label,
            icon,
            active: pathname === path,
            onClick: () => navigate(path),
        })

        const items: NavItem[] = [link('home', roleHome(role), t('nav.home'), <DashboardIcon />)]
        // Guruh, dars, o'quvchi va o'qituvchi qo'shish — administrator panelida (`extraPanels`).
        if (role === 'SUPER_ADMIN') items.push(link('admin', '/admin', t('nav.academics'), <FolderIcon />))
        if (role === 'TEACHER') items.push(link('attendance', '/attendance', t('nav.attendance'), <CalendarIcon />))
        if (role === 'TEACHER' || role === 'ADMINISTRATOR' || role === 'SUPER_ADMIN') {
            // Tahrirlagich ichida ham menyuda "Uy vazifalari" belgilangan tursin.
            items.push({
                ...link('homework', '/homework', t('hw.title'), <BookOpenIcon />),
                active: pathname === '/homework' || pathname.startsWith('/homework/'),
            })
        }
        if (role === 'ADMINISTRATOR' || role === 'SUPER_ADMIN') {
            // Kurs ichidagi sahifada ham menyuda "Kurslar" belgilangan tursin.
            items.push({
                ...link('courses', '/courses', t('course.title'), <LayersIcon />),
                active: pathname === '/courses' || pathname.startsWith('/courses/'),
            })
            if (can('LEAD_MANAGEMENT')) items.push(link('leads', '/leads', t('lead.title'), <TargetIcon />))
            if (can('INVOICE_MANAGEMENT')) items.push(link('payments', '/payments', t('invoice.title'), <WalletIcon />))
        }
        items.push(link('settings', '/settings', t('nav.settings'), <SettingsIcon />))

        return [{ key: 'global', label: t('nav.group.sections'), items }]
    }, [session.role, session.permissions, pathname, navigate, t])

    return <AppNavContext.Provider value={sections}>{children}</AppNavContext.Provider>
}
