import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { GroupDetailModal } from './GroupDetailModal'
import type { AdminRow } from '../types'

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 'test-token', role: 'ADMINISTRATOR', claims: {}, permissions: [] }),
}))

const group: AdminRow = {
    id: 'g1',
    name: 'IELTS kechki',
    levelName: 'Band 6.5',
    room: '303',
    status: 'ONGOING',
    maxStudents: 2,
    teacher: { id: 't1', name: 'Nodira' },
    timeTable: { dayType: 'ODD', startTime: '12:00:00', endTime: '13:30:00' },
}

/** Kichik "backend": enrollment qo'shilsa keyingi GET da ko'rinadi. */
function mockBackend() {
    const enrolled = [{ id: 'e1', studentId: 's1', fullName: 'Aziza Karimova', phone: '+998931001001' }]
    const students = [
        { id: 's1', userDto: { fullName: 'Aziza Karimova', phone: '+998931001001' } },
        { id: 's2', userDto: { fullName: 'Bekzod Toshev', phone: '+998931001002' } },
    ]
    const fetchMock = vi.fn((url: string, init?: RequestInit) => {
        const href = String(url)
        let body: unknown = []
        if (href.includes('/enrollments') && init?.method === 'POST') {
            const { studentId } = JSON.parse(String(init.body))
            const student = students.find((item) => item.id === studentId)!
            const created = { id: 'e' + studentId, studentId, fullName: student.userDto.fullName, phone: student.userDto.phone }
            enrolled.push(created)
            body = created
        } else if (href.includes('/enrollments') && init?.method === 'DELETE') {
            enrolled.splice(enrolled.findIndex((item) => href.includes(`/enrollments/${item.id}?`)), 1)
            body = ''
        } else if (href.includes('/enrollments')) {
            body = { content: [...enrolled], totalPages: 1 }
        } else if (href.includes('/student')) {
            body = { content: students, totalPages: 1 }
        }
        return Promise.resolve({
            ok: true,
            status: 200,
            text: () => Promise.resolve(body === '' ? '' : JSON.stringify(body)),
            json: () => Promise.resolve(body),
        })
    })
    vi.stubGlobal('fetch', fetchMock)
    return fetchMock
}

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
})

function enrolledSection() {
    return screen.getByRole('region', { name: /Guruhdagi o'quvchilar/ })
}

describe('GroupDetailModal', () => {
    it('guruh ma’lumoti va guruhdagi o‘quvchilarni ko‘rsatadi', async () => {
        mockBackend()
        renderWithProviders(<GroupDetailModal group={group} onClose={vi.fn()} />)

        expect(screen.getByText('Band 6.5')).toBeInTheDocument()
        expect(screen.getByText('Nodira')).toBeInTheDocument()
        expect(await within(enrolledSection()).findByText('Aziza Karimova')).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: "Guruhdagi o'quvchilar (1)" })).toBeInTheDocument()
        expect(screen.getByText('1 / 2')).toBeInTheDocument()
    })

    it('qidiruvda guruhdagi o‘quvchi chiqmaydi; qo‘shilgani darhol ro‘yxatga tushadi va xabar chiqadi', async () => {
        const fetchMock = mockBackend()
        renderWithProviders(<GroupDetailModal group={group} onClose={vi.fn()} />)

        const addSection = screen.getByRole('region', { name: "O'quvchi qo'shish" })
        expect(await within(addSection).findByText('Bekzod Toshev')).toBeInTheDocument()
        expect(within(addSection).queryByText('Aziza Karimova')).not.toBeInTheDocument()

        await userEvent.click(within(addSection).getByRole('button', { name: "Bekzod Toshev ni guruhga qo'shish" }))

        expect(await screen.findByRole('status')).toHaveTextContent("Bekzod Toshev guruhga qo'shildi")
        expect(await within(enrolledSection()).findByText('Bekzod Toshev')).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: "Guruhdagi o'quvchilar (2)" })).toBeInTheDocument()
        expect(fetchMock.mock.calls.some(([, init]) => (init as RequestInit | undefined)?.method === 'POST')).toBe(true)

        // Guruh to'ldi (2 / 2) — qo'shish ogohlantirish bilan yopiladi.
        await waitFor(() => expect(screen.getByText(/Guruh to'la: 2 ta o'quvchi/)).toBeInTheDocument())
    })

    it('guruhdan chiqarish sabab bilan va natija ko‘rinadi', async () => {
        mockBackend()
        renderWithProviders(<GroupDetailModal group={group} onClose={vi.fn()} />)

        const section = enrolledSection()
        await within(section).findByText('Aziza Karimova')
        await userEvent.click(within(section).getByRole('button', { name: 'Chiqarish' }))
        await userEvent.type(within(section).getByRole('textbox'), 'Boshqa shaharga ko‘chdi')
        await userEvent.click(within(section).getByRole('button', { name: /Chiqarish|Tasdiqlash/ }))

        expect(await screen.findByRole('status')).toHaveTextContent('Aziza Karimova guruhdan chiqarildi')
        await waitFor(() => expect(within(enrolledSection()).queryByText('Aziza Karimova')).not.toBeInTheDocument())
    })
})
