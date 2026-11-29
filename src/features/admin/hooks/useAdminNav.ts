import { createElement } from 'react'
import { useT } from '@/shared/i18n'
import type { NavSection } from '@/shared/ui'
import { AdminNavIcon } from '../components/AdminSidebar'
import type { EntityConfig, EntityKey } from '../types'

/**
 * Admin bo'limlari — faqat chap menyuda (`AppShell` `nav`; telefonda
 * drawer). Ilgari telefonda sarlavha ostida yana bir tasma bor edi —
 * bir xil ro'yxat ikki joyda turardi. Darajalar, lidlar va to'lovlar
 * umumiy menyuda (`AppNavigation`). Sahifa 250 qatordan oshmasin deb alohida.
 */
export function useAdminNav(
    entities: EntityConfig[],
    activeTab: EntityKey,
    onTabChange: (tab: EntityKey) => void
): NavSection[] {
    const { t } = useT()

    return [
        {
            key: 'entities',
            items: entities.map((item) => ({
                key: item.key,
                label: t(item.pluralKey),
                icon: createElement(AdminNavIcon, { navKey: item.key }),
                active: item.key === activeTab,
                onClick: () => onTabChange(item.key),
            })),
        },
    ]
}
