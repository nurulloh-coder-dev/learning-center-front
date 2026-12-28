import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { HomeworkListPage } from './HomeworkListPage'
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

const hw = (id: string, title: string, levelId: string, courseId = 'en') => ({ id, title, courseId, levelId, contents: [] })

function serve(courses: unknown[], homework: unknown[] = []) {
    return mockApi((url) => {
        if (url.pathname.endsWith('/course')) return { body: { content: courses } }
        if (url.pathname.endsWith('/homework')) return { body: { content: homework, totalPages: 1, totalElements: homework.length } }
        return undefined
    })
}

describe('HomeworkListPage', () => {
    it('kurs → daraja → vazifalar tartibida ochiladi, darajada vazifa soni ko‘rinadi', async () => {
        const fetchMock = serve(
            [
                { id: 'en', name: 'English', levels: [{ id: 'a1', name: 'A1' }, { id: 'a2', name: 'A2' }] },
                { id: 'm', name: 'Matematika', levels: [] },
            ],
            [hw('h1', '1.1', 'a1'), hw('h2', '1.2', 'a1'), hw('h3', '2.1', 'a2')],
        )
        renderWithProviders(<HomeworkListPage />, { route: '/homework' })

        await userEvent.click(await screen.findByRole('button', { name: /English/ }))
        expect(await screen.findByRole('button', { name: /A1.*2 ta vazifa/ })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /A2.*1 ta vazifa/ })).toBeInTheDocument()
        const listCall = fetchMock.mock.calls.map(([u]) => String(u)).find((u) => u.includes('/homework'))
        expect(listCall).toContain('courseId=en')

        await userEvent.click(screen.getByRole('button', { name: /A1/ }))
        expect(await screen.findByText('1.1')).toBeInTheDocument()
        expect(screen.getByText('1.2')).toBeInTheDocument()
        expect(screen.queryByText('2.1')).not.toBeInTheDocument()

        // Yo'l orqali kurslarga qaytiladi.
        await userEvent.click(screen.getByRole('button', { name: 'Kurslar' }))
        expect(await screen.findByRole('button', { name: /Matematika/ })).toBeInTheDocument()
    })

    it('bitta kurs va bitta daraja bo‘lsa, tanlovsiz to‘g‘ri ro‘yxatga o‘tadi', async () => {
        serve([{ id: 'en', name: 'English', levels: [{ id: 'a1', name: 'A1' }] }], [hw('h1', '1.1', 'a1')])
        renderWithProviders(<HomeworkListPage />, { route: '/homework' })

        expect(await screen.findByText('1.1')).toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'Kurslar' })).not.toBeInTheDocument()
    })

    it('manzildagi tanlovdan boshlaydi', async () => {
        serve(
            [
                { id: 'en', name: 'English', levels: [{ id: 'a1', name: 'A1' }, { id: 'a2', name: 'A2' }] },
                { id: 'm', name: 'Matematika', levels: [] },
            ],
            [hw('h3', '2.1', 'a2')],
        )
        renderWithProviders(<HomeworkListPage />, { route: '/homework?course=en&level=a2' })

        expect(await screen.findByText('2.1')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'English' })).toBeInTheDocument()
    })
})
