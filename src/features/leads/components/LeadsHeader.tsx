import type { LeadStatus } from '@/shared/types'
import { LEAD_STATUSES } from '@/shared/types'
import { useT } from '@/shared/i18n'
import { Panel, SearchInput, Select } from '@/shared/ui'

interface LeadsHeaderProps {
    total: number
    search: string
    onSearchChange: (value: string) => void
    filter: LeadStatus | ''
    onFilterChange: (value: LeadStatus | '') => void
}

export function LeadsHeader({
    total,
    search,
    onSearchChange,
    filter,
    onFilterChange,
}: LeadsHeaderProps) {
    const { t } = useT()

    return (
        <Panel>
            <div className="flex flex-wrap items-end justify-between gap-4">
                {/* Kartasiz: rangli belgi va "Jami" qutisi o'rniga oddiy matn. */}
                <div>
                    <p className="text-xs text-fg-muted">{t('lead.eyebrow')}</p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-fg">{t('lead.title')}</h1>
                    <p className="mt-1 text-sm text-fg-muted">{t('lead.description')}</p>
                </div>
                <p className="text-sm text-fg-muted">
                    {t('lead.total')} <span className="text-xl font-bold text-fg tabular-nums">{total}</span>
                </p>
            </div>
            <div className="mt-5 flex flex-col gap-2 md:flex-row">
                <SearchInput
                    aria-label={t('lead.search')}
                    placeholder={t('lead.search')}
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                />
                <Select
                    aria-label={t('lead.allStatuses')}
                    className="md:w-52"
                    placeholder={t('lead.allStatuses')}
                    value={filter}
                    options={LEAD_STATUSES.map((status) => ({
                        value: status,
                        label: t(`lead.status.${status}`),
                    }))}
                    onChange={(event) => onFilterChange(event.target.value as LeadStatus | '')}
                />
            </div>
        </Panel>
    )
}
