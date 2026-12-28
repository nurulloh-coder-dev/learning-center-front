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
            const href = String(url)
            const body = href.includes('/group-level/names')
                ? [
                      { id: 'lv1', name: 'Beginner', courseName: 'Ingliz tili' },
                      { id: 'lv2', name: 'Elementary', courseName: 'Ingliz tili' },
                      { id: 'lv3', name: 'A1', courseName: 'Matematika' },
                  ]
                : href.includes('/teacher/filter-for-group-create')
                  ? [{ id: 't1', name: 'Nodira' }]
                  : href.includes('/group/room-conflicts') && href.includes('room=303')
                    ? [
                          {
                              groupId: 'g9',
                              groupName: 'IELTS kechki',
                              room: '303',
                              teacherName: 'Aziz',
                              dayType: 'ODD',
                              startTime: '12:00:00',
                              endTime: '13:30:00',
                              startDate: '2026-09-01',
                              status: 'ONGOING',
                          },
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

    it('darajani nomi bo‘yicha qidirib tanlash mumkin, kurs nomi bilan', async () => {
        mockFetch()
        const onSubmit = renderGroupForm([{ value: 'b1', label: 'Chilonzor' }])

        const level = screen.getByRole('combobox', { name: 'Boshlanish darajasi' })
        await userEvent.click(level)
        await waitFor(() => expect(screen.getByRole('option', { name: 'Ingliz tili · Elementary' })).toBeInTheDocument())
        await userEvent.type(level, 'mat')
        expect(screen.queryByRole('option', { name: 'Ingliz tili · Elementary' })).not.toBeInTheDocument()
        await userEvent.click(screen.getByRole('option', { name: 'Matematika · A1' }))
        expect(level).toHaveValue('Matematika · A1')

        await userEvent.click(screen.getByRole('button', { name: 'Saqlash' }))
        expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ levelId: 'lv3' }))
    })

    it('o‘qituvchi daraja tanlanmaguncha yopiq, keyin shu kurs bo‘yicha so‘raladi', async () => {
        mockFetch()
        renderGroupForm([{ value: 'b1', label: 'Chilonzor' }])

        const teacher = screen.getByRole('combobox', { name: "O'qituvchi" })
        expect(teacher).toBeDisabled()
        expect(screen.getByText(/Avval daraja, kun turi va vaqtni tanlang/)).toBeInTheDocument()

        const level = screen.getByRole('combobox', { name: 'Boshlanish darajasi' })
        await userEvent.click(level)
        await userEvent.click(await screen.findByRole('option', { name: 'Matematika · A1' }))

        await waitFor(() => expect(teacher).toBeEnabled())
        expect(screen.getByRole('option', { name: 'Nodira' })).toBeInTheDocument()
        const teacherCall = vi.mocked(fetch).mock.calls.map((call) => String(call[0])).find((url) => url.includes('/teacher/filter-for-group-create'))
        expect(teacherCall).toContain('levelId=lv3')
    })

    it('xona band bo‘lsa ogohlantiradi, lekin saqlashga to‘sqinlik qilmaydi', async () => {
        mockFetch()
        const onSubmit = renderGroupForm([{ value: 'b1', label: 'Chilonzor' }])

        await userEvent.type(screen.getByRole('textbox', { name: 'Xona' }), '303')
        expect(await screen.findByText('Bu xona shu kunlarda va shu vaqtda band', {}, { timeout: 2000 })).toBeInTheDocument()
        expect(screen.getByText('IELTS kechki')).toBeInTheDocument()
        expect(screen.getByText(/Aziz/)).toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: 'Saqlash' }))
        expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ room: '303' }))
    })
})
