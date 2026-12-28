import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { renderWithProviders } from '@/test/renderWithProviders'
import { CourseDetailPage } from './CourseDetailPage'
import { mockApi } from './coursesTestApi'

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 't', role: 'SUPER_ADMIN', claims: {}, permissions: [] }),
    useAuth: () => ({ session: null, signIn: vi.fn(), signOut: vi.fn(), isRestoring: false }),
    useHasPermission: () => true,
}))

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    localStorage.clear()
})

const course = { id: 'en', name: 'Ingliz tili', levels: [{ id: 'a1', name: 'A1' }, { id: 'a2', name: 'A2' }] }
const levels = [
    { id: 'a2', name: 'A2', lessonCount: 24, orderNumber: 2, durationInMonths: 2, monthlyFee: 350000, courseId: 'en' },
    { id: 'a1', name: 'A1', lessonCount: 12, orderNumber: 1, durationInMonths: 1, monthlyFee: 300000, courseId: 'en' },
]

function renderPage() {
    renderWithProviders(
        <Routes>
            <Route path="/courses/:courseId" element={<CourseDetailPage />} />
        </Routes>,
        { route: '/courses/en' }
    )
}

describe('CourseDetailPage', () => {
    it('faqat shu kursning darajalarini so‘raydi va ularni tartib bilan ko‘rsatadi', async () => {
        const fetchMock = mockApi((url) => {
            if (url.pathname.endsWith('/course/en')) return { body: course }
            if (url.pathname.endsWith('/group-level')) return { body: levels }
            return undefined
        })
        renderPage()

        expect(await screen.findByRole('heading', { name: 'Ingliz tili' })).toBeInTheDocument()
        const rows = await screen.findAllByRole('row')
        // Sarlavha qatori + ikki daraja, A1 birinchi (tartib raqami bo'yicha).
        expect(rows[1]).toHaveTextContent('A1')
        expect(rows[2]).toHaveTextContent('A2')

        const levelCall = fetchMock.mock.calls.find(([input]) => String(input).includes('/group-level'))
        expect(String(levelCall?.[0])).toContain('courseId=en')
    })

    it('yangi daraja shu kursga, keyingi tartib raqami bilan yuboriladi', async () => {
        const fetchMock = mockApi((url, init) => {
            if (url.pathname.endsWith('/course/en')) return { body: course }
            if (url.pathname.endsWith('/group-level') && init?.method === 'POST') return { status: 201, body: {} }
            if (url.pathname.endsWith('/group-level')) return { body: levels }
            return undefined
        })
        renderPage()

        await userEvent.click(await screen.findByRole('button', { name: 'Yangi daraja' }))
        // Tartib raqami formada so'ralmaydi — u fonda "oxirgi + 1" bo'lib yuboriladi.
        expect(screen.queryByRole('spinbutton', { name: 'Tartib raqami' })).not.toBeInTheDocument()

        await userEvent.type(screen.getByRole('textbox', { name: 'Nomi' }), 'B1')
        await userEvent.type(screen.getByRole('spinbutton', { name: 'Muddati (oy)' }), '3')
        await userEvent.type(screen.getByRole('spinbutton', { name: 'Oyiga darslar soni' }), '12')
        expect(screen.getByText('Jami: 36 ta dars')).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'Saqlash' }))

        await waitFor(() => expect(fetchMock.mock.calls.some(([, init]) => init?.method === 'POST')).toBe(true))
        const post = fetchMock.mock.calls.find(([, init]) => init?.method === 'POST')
        expect(JSON.parse(String(post?.[1]?.body))).toMatchObject({ courseId: 'en', name: 'B1', orderNumber: 3, lessonCount: 36, durationInMonths: 3 })
    })

    it('tahrirlashda oyiga darslar soni ko‘rsatiladi (jami ÷ oylar)', async () => {
        mockApi((url) => {
            if (url.pathname.endsWith('/course/en')) return { body: course }
            if (url.pathname.endsWith('/group-level')) return { body: levels }
            return undefined
        })
        renderPage()

        // A2: jami 24 dars, 2 oy → oyiga 12.
        const editButtons = await screen.findAllByRole('button', { name: 'Tahrirlash' })
        await userEvent.click(editButtons[1])
        expect(screen.getByRole('spinbutton', { name: 'Oyiga darslar soni' })).toHaveValue(12)
    })

    it('darajasi bor kursni o‘chirib bo‘lmasa, server sababini ko‘rsatadi', async () => {
        vi.spyOn(window, 'confirm').mockReturnValue(true)
        mockApi((url, init) => {
            if (url.pathname.endsWith('/course/en') && init?.method === 'DELETE') {
                return { status: 409, body: { message: 'Bu kursda hali darajalar bor.' } }
            }
            if (url.pathname.endsWith('/course/en')) return { body: course }
            if (url.pathname.endsWith('/group-level')) return { body: levels }
            return undefined
        })
        renderPage()

        await userEvent.click(await screen.findByRole('button', { name: 'Kursni o‘chirish' }))
        expect(await screen.findByText('Bu kursda hali darajalar bor.')).toBeInTheDocument()
    })
})
