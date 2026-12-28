import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { HomeworkEditorPage } from './HomeworkEditorPage'
import { mockApi } from './homeworkTestApi'

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 't', role: 'TEACHER', claims: {}, permissions: ['HOMEWORK_MANAGEMENT'] }),
    useAuth: () => ({ session: null, signIn: vi.fn(), signOut: vi.fn(), isRestoring: false }),
    useHasPermission: () => true,
}))

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
})

function openNew() {
    mockApi((url) =>
        url.pathname.endsWith('/course')
            ? { body: { content: [{ id: 'en', name: 'English', levels: [{ id: 'a1', name: 'A1' }] }] } }
            : undefined,
    )
    renderWithProviders(<HomeworkEditorPage />, { route: '/homework/new?course=en&level=a1' })
}

const preview = () => within(screen.getByRole('region', { name: 'O‘quvchi ko‘rinishi' }))

describe('HomeworkEditorPage (studiya)', () => {
    it('avval bo‘lim turini so‘raydi, keyin yozilgan savol chapda jonli chiqadi', async () => {
        openNew()
        await userEvent.click(await screen.findByRole('button', { name: /Test/ }))

        expect(preview().getByText(/yozishni boshlang/i)).toBeInTheDocument()
        await userEvent.type(screen.getByRole('textbox', { name: '1-savol' }), 'Capital of France?')
        await userEvent.type(screen.getByRole('textbox', { name: '1-variant' }), 'Paris')

        expect(preview().getByText('Capital of France?')).toBeInTheDocument()
        expect(preview().getByText('Paris')).toBeInTheDocument()
    })

    it('“Yangi savol” yangi sahifa ochadi — chapda 2 / 2', async () => {
        openNew()
        await userEvent.click(await screen.findByRole('button', { name: /Test/ }))
        expect(preview().getByText('1 / 1')).toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: /Yangi savol/ }))
        expect(preview().getByText('2 / 2')).toBeInTheDocument()

        await userEvent.click(preview().getByRole('button', { name: 'Oldingi sahifa' }))
        expect(preview().getByText('1 / 2')).toBeInTheDocument()
    })

    it('variantlar ko‘pi bilan 6 ta', async () => {
        openNew()
        await userEvent.click(await screen.findByRole('button', { name: /Test/ }))
        const add = () => screen.queryByRole('button', { name: /Variant qo‘shish/ })
        while (add()) await userEvent.click(add()!)

        expect(screen.getAllByRole('textbox', { name: /-variant$/ })).toHaveLength(6)
        expect(screen.getByText('Ko‘pi bilan 6 ta variant')).toBeInTheDocument()
    })
})
