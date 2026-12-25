import { useT } from '@/shared/i18n'
import { GROUP_STATUSES } from '@/shared/types'
import { Button, PanelToolbar, SearchInput, Select } from '@/shared/ui'

interface EntityListHeaderProps {
    plural: string
    singular: string
    showStatusFilter: boolean
    statusFilter: string
    search: string
    onStatusChange: (status: string) => void
    onSearchChange: (search: string) => void
    onCreate: () => void
    /** Faqat o'quvchi va o'qituvchida — Excel import sahifasiga o'tadi. */
    onImport?: () => void
}

export function EntityListHeader({
    plural,
    singular,
    showStatusFilter,
    statusFilter,
    search,
    onStatusChange,
    onSearchChange,
    onCreate,
    onImport,
}: EntityListHeaderProps) {
    const { t } = useT()

    return (
        <PanelToolbar title={plural}>
            {showStatusFilter && (
                <Select
                    aria-label={t('admin.filterStatus')}
                    className="w-full sm:w-auto"
                    // Bo'sh qiymat — filtrsiz: backend `status` siz hammasini beradi.
                    options={[
                        { value: '', label: t('admin.allStatuses') },
                        ...GROUP_STATUSES.map((status) => ({ value: status, label: t(`status.${status}`) })),
                    ]}
                    value={statusFilter}
                    onChange={(event) => onStatusChange(event.target.value)}
                />
            )}
            <SearchInput
                className="min-w-40 flex-1 sm:w-64 sm:flex-none"
                aria-label={t('admin.search', { entity: plural.toLowerCase() })}
                placeholder={t('admin.search', { entity: plural.toLowerCase() })}
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
            />
            {onImport && <Button onClick={onImport}>{t('import.button')}</Button>}
            <Button variant="primary" onClick={onCreate}>
                {t('admin.new', { entity: singular.toLowerCase() })}
            </Button>
        </PanelToolbar>
    )
}
