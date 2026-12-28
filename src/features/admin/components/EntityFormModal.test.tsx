import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FORM_CONFIGS } from '../config/forms'
import { renderWithProviders } from '@/test/renderWithProviders'
import { EntityFormModal } from './EntityFormModal'

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 'test-token', role: 'ADMINISTRATOR', claims: {}, permissions: [] }),
}))

/** `/group-level/names` ga darajalar, qolgan so'rovlarga bo'sh ro'yxat qaytaradi. */
function mockFetch() {
    vi.stubGlobal(
        'fetch',
        vi.fn((url: string) => {
            const body = String(url).includes('/group-level/names')
                ? [
                      { id: 'lv1', name: 'Beginner' },
                      { id: 'lv2', name: 'Elementary' },
                  ]
                : []
            return Promise.resolve({
                ok: true,
                status: 200,
                text: () => Promise.resolve(JSON.stringify(body)),
                json: () => Promise.resolve(body),
            })
        })
    )
}

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    localStorage.clear()
})

function renderGroupForm(branchOptions: { value: string; label: string }[], onSubmit = vi.fn()) {
    const config = FORM_CONFIGS.groups!
    renderWithProviders(
        <EntityFormModal
            mode="create"
            entityLabel="Guruh"
            initialValues={config.getInitialValues(null)}
            draftKey="entity:groups:test"
            formConfig={config}
            fallbackColumns={[]}
            teacherOptions={[]}
            groupOptions={[]}
            branchOptions={branchOptions}
            isSaving={false}
            error={null}
            onSubmit={onSubmit}
            onClose={vi.fn()}
        />
    )
    return onSubmit
}

describe('EntityFormModal — guruh yaratish', () => {
    it('filial bitta bo‘lsa, uning nomi qulflangan tanlagichda ko‘rinadi va yuboriladi', async () => {
        mockFetch()
        const onSubmit = renderGroupForm([{ value: 'b1', label: 'Chilonzor' }])

        const branch = screen.getByRole('combobox', { name: 'Filial' })
        expect(branch).toBeDisabled()
        expect(branch).toHaveDisplayValue('Chilonzor')

        await userEvent.click(screen.getByRole('button', { name: 'Saqlash' }))
        expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ branchId: 'b1' }))
    })

    it('filial bir nechta bo‘lsa, tanlash mumkin', () => {
        mockFetch()
        renderGroupForm([
            { value: 'b1', label: 'Chilonzor' },
            { value: 'b2', label: 'Yunusobod' },
        ])
        expect(screen.getByRole('combobox', { name: 'Filial' })).toBeEnabled()
    })

    it('boshlanish darajasini tanlash mumkin', async () => {
        mockFetch()
        const onSubmit = renderGroupForm([{ value: 'b1', label: 'Chilonzor' }])

        const level = screen.getByRole('combobox', { name: 'Boshlanish darajasi' })
        await waitFor(() => expect(screen.getByRole('option', { name: 'Elementary' })).toBeInTheDocument())
        await userEvent.selectOptions(level, 'lv2')

        await userEvent.click(screen.getByRole('button', { name: 'Saqlash' }))
        expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ levelId: 'lv2' }))
    })
})
