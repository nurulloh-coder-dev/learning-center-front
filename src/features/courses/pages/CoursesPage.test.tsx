import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { CoursesPage } from './CoursesPage'
import { mockApi } from './coursesTestApi'

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 't', role: 'SUPER_ADMIN', claims: {}, permissions: [] }),
    useAuth: () => ({ session: null, signIn: vi.fn(), signOut: vi.fn(), isRestoring: false }),
    useHasPermission: () => true,
}))

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
})

describe('CoursesPage', () => {
    it('har bir kursni darajalari bilan karta qilib ko‘rsatadi', async () => {
        mockApi((url) =>
            url.pathname.endsWith('/course')
                ? {
                      body: {
                          content: [
                              { id: 'en', name: 'Ingliz tili', levels: [{ id: 'a1', name: 'A1' }] },
                              { id: 'm', name: 'Matematika', levels: [] },
                          ],
                      },
                  }
                : undefined
        )
        renderWithProviders(<CoursesPage />)

        expect(await screen.findByRole('link', { name: /Ingliz tili/ })).toHaveAttribute('href', '/courses/en')
        expect(screen.getByRole('link', { name: /Matematika/ })).toBeInTheDocument()
    })

    it('kurs bo‘lmasa, birinchisini qo‘shishni taklif qiladi va nomini yuboradi', async () => {
        const fetchMock = mockApi((url, init) => {
            if (url.pathname.endsWith('/course') && init?.method === 'POST') {
                return { status: 201, body: { id: 'new', name: 'Ingliz tili', levels: [] } }
            }
            if (url.pathname.endsWith('/course')) return { body: { content: [] } }
            return undefined
        })
        renderWithProviders(<CoursesPage />)

        expect(await screen.findByText('Hali kurs yo‘q')).toBeInTheDocument()
        await userEvent.click(screen.getAllByRole('button', { name: 'Yangi kurs' })[0])
        await userEvent.type(screen.getByRole('textbox', { name: 'Kurs nomi' }), '  Ingliz tili ')
        await userEvent.click(screen.getByRole('button', { name: 'Saqlash' }))

        const post = fetchMock.mock.calls.find(([, init]) => init?.method === 'POST')
        expect(JSON.parse(String(post?.[1]?.body))).toEqual({ name: 'Ingliz tili', language: null })
    })
})
