import { useT } from '@/shared/i18n'
import { formatCell, formatHeader } from '@/shared/lib'
import { DataTable, EditIcon, IconButton, TrashIcon } from '@/shared/ui'
import type { DataTableColumn } from '@/shared/ui'
import type { ColumnConfig } from '../config/columns'
import type { AdminRow } from '../types'

interface EntityTableProps {
    rows: AdminRow[]
    /** Ko'rsatiladigan ustun kalitlari (konfiguratsiyadan yoki avtomatik). */
    columns: string[]
    columnConfigs?: ColumnConfig[]
    isLoading: boolean
    /** "… topilmadi" xabarida ishlatiladigan bo'lim nomi. */
    entityLabel: string
    /**
     * Berilsa, birinchi ustun (nomi) tugmaga aylanadi va qatorni ochadi —
     * guruhlarda o'quvchilar shu oynada boshqariladi.
     */
    onOpen?: (row: AdminRow) => void
    onEdit: (row: AdminRow) => void
    onDelete: (row: AdminRow) => void
}

export function EntityTable({
    rows,
    columns,
    columnConfigs,
    isLoading,
    entityLabel,
    onOpen,
    onEdit,
    onDelete,
}: EntityTableProps) {
    const { t } = useT()

    function headerLabel(key: string) {
        const config = columnConfigs?.find((column) => column.key === key)
        // Konfiguratsiyasiz rejimda tarjima yo'q — kalitning o'zi ko'rsatiladi.
        return config ? t(config.labelKey) : formatHeader(key)
    }

    function renderCell(row: AdminRow, key: string) {
        const config = columnConfigs?.find((column) => column.key === key)
        if (config?.render) return config.render(row)
        return formatCell(config?.get ? config.get(row) : row[key])
    }

    const tableColumns: DataTableColumn<AdminRow>[] = columns.map((key, index) => ({
        key,
        header: headerLabel(key),
        render: (row) =>
            onOpen && index === 0 ? (
                <button
                    type="button"
                    className="w-full cursor-pointer text-left font-medium text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand"
                    onClick={() => onOpen(row)}
                >
                    {renderCell(row, key)}
                </button>
            ) : (
                renderCell(row, key)
            ),
    }))

    return (
        <DataTable
            rows={rows}
            columns={tableColumns}
            isLoading={isLoading}
            loadingText={t('common.loading')}
            emptyText={t('admin.notFound', { entity: entityLabel })}
            getRowKey={(row) => row.id}
            actionsHeader={t('admin.actions')}
            renderActions={(row) => (
                <>
                    <IconButton label={t('common.edit')} onClick={() => onEdit(row)}>
                        <EditIcon />
                    </IconButton>
                    <IconButton label={t('common.delete')} tone="danger" onClick={() => onDelete(row)}>
                        <TrashIcon />
                    </IconButton>
                </>
            )}
        />
    )
}
