import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { BuildingIcon, CalendarIcon, StatCard, WalletIcon } from '@/shared/ui'
import { space } from '@/shared/ui/themeClasses'
import { useOrganizations } from '../hooks/useOrganizations'
import { usePlans } from '../hooks/usePlans'
import { useSubscriptions } from '../hooks/useSubscriptions'

/**
 * Tizimdagi umumiy sonlar. Ro'yxatlar qidiruvsiz so'raladi: jadvalda qidirilganda
 * jami son o'zgarib ketmasin.
 */
export function DeveloperStats({ token }: { token: string }) {
    const { t } = useT()
    const organizations = useOrganizations(token, 0, '')
    const subscriptions = useSubscriptions(token, 0, '')
    const plans = usePlans(token)

    const items = [
        { key: 'organizations', label: t('developer.organizationsTab'), icon: <BuildingIcon />, query: organizations, value: organizations.totalElements },
        { key: 'subscriptions', label: t('developer.subscriptionsTab'), icon: <CalendarIcon />, query: subscriptions, value: subscriptions.totalElements },
        { key: 'plans', label: t('developer.plansTab'), icon: <WalletIcon />, query: plans, value: plans.plans.length },
    ]

    return (
        <div className={cn('grid grid-cols-2 *:first:col-span-2 md:grid-cols-3 md:*:first:col-span-1', space.section)}>
            {items.map(({ key, label, icon, query, value }) => {
                // Xato — "0" emas, "—": aks holda "hech narsa yo'q" deb o'qiladi.
                const known = query.error == null && !query.isLoading
                return (
                    <StatCard
                        key={key}
                        label={label}
                        icon={icon}
                        value={known ? value : query.error != null ? '—' : '···'}
                        muted={!known}
                    />
                )
            })}
        </div>
    )
}
