import { createElement, type ReactNode } from 'react'
import { useT, type TranslationKey } from '@/shared/i18n'
import { BuildingIcon, CalendarIcon, WalletIcon, type NavSection } from '@/shared/ui'

export type DeveloperTab = 'organizations' | 'subscriptions' | 'plans'

const TABS: { key: DeveloperTab; labelKey: TranslationKey; icon: ReactNode }[] = [
    { key: 'organizations', labelKey: 'developer.organizationsTab', icon: createElement(BuildingIcon) },
    { key: 'subscriptions', labelKey: 'developer.subscriptionsTab', icon: createElement(CalendarIcon) },
    { key: 'plans', labelKey: 'developer.plansTab', icon: createElement(WalletIcon) },
]

/**
 * Dasturchi bo'limlari — chap menyuda (telefonda drawer), admin va
 * super-admin bilan bir xil. Ilgari ular sarlavha ostida alohida
 * tugmalar qatori edi va menyuda umuman yo'q edi.
 */
export function useDeveloperNav(active: DeveloperTab, onChange: (tab: DeveloperTab) => void) {
    const { t } = useT()

    const nav: NavSection[] = [
        {
            key: 'developer',
            items: TABS.map((tab) => ({
                key: tab.key,
                label: t(tab.labelKey),
                icon: tab.icon,
                active: tab.key === active,
                onClick: () => onChange(tab.key),
            })),
        },
    ]
    const activeLabel = t(TABS.find((tab) => tab.key === active)?.labelKey ?? 'developer.title')

    return { nav, activeLabel }
}
