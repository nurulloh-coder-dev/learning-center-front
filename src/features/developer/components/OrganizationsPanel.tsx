import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { Button, ErrorBox, Pagination, Panel, PanelToolbar, SearchInput } from '@/shared/ui'
import { OrganizationTable } from './OrganizationTable'
import { useOrganizations } from '../hooks/useOrganizations'
import type { OrganizationDto } from '@/shared/types'

interface OrganizationsPanelProps {
    token: string
    page: number
    search: string
    onPageChange: (page: number) => void
    onSearchChange: (search: string) => void
    onCreate: () => void
    onAddSuperAdmin: (organization: OrganizationDto) => void
}

/** Sahifa 250 qatordan oshmasligi uchun tab alohida komponentda. */
export function OrganizationsPanel({
    token,
    page,
    search,
    onPageChange,
    onSearchChange,
    onCreate,
    onAddSuperAdmin,
}: OrganizationsPanelProps) {
    const { t } = useT()
    const { organizations, totalPages, totalElements, isLoading, error } = useOrganizations(
        token,
        page,
        search
    )

    return (
        <Panel>
            <PanelToolbar title={t('developer.organizationsTab')}>
                <SearchInput
                    className="min-w-40 flex-1 sm:w-64 sm:flex-none"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder={t('organization.search')}
                />
                <Button variant="primary" onClick={onCreate}>
                    {t('organization.new')}
                </Button>
            </PanelToolbar>

            {error != null && <ErrorBox>{errorMessage(error)}</ErrorBox>}

            <OrganizationTable
                organizations={organizations}
                isLoading={isLoading}
                onAddSuperAdmin={onAddSuperAdmin}
            />

            <Pagination
                page={page}
                totalPages={totalPages}
                totalElements={totalElements}
                onPageChange={onPageChange}
            />
        </Panel>
    )
}
