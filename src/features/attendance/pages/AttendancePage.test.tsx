import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { AttendancePage } from './AttendancePage'

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 'test-token', role: 'TEACHER', claims: {}, permissions: [] }),
    useAuth: () => ({ session: null, signIn: vi.fn(), signOut: vi.fn(), isRestoring: false }),
    useHasPermission: () => true,
}))

const STUDENT = { id: 's1', userDto: { fullName: 'Ali Valiyev' } }

/** URL bo'yicha javob: guruhlar ro'yxati va har guruhning o'quvchilari. */
function stubApi(groups: { id: string; name: string }[]) {
    const fetchMock = vi.fn((input: string) => {
        const url = new URL(input, 'http://localhost')
        let body: unknown = []
        if (url.pathname.endsWith('/group/groups')) body = groups
        if (url.pathname.endsWith('/group/groupInfo')) {
            const id = url.searchParams.get('groupId')
            body = { groupDto: { id, name: groups.find((group) => group.id === id)?.name }, studentDto: id === 'g2' ? [STUDENT] : [] }
        }
        return Promise.resolve({ ok: true, status: 200, text: () => Promise.resolve(JSON.stringify(body)) })
    })
    vi.stubGlobal('fetch', fetchMock)
    return fetchMock
}

function requestedGroupIds(fetchMock: ReturnType<typeof stubApi>): (string | null)[] {
    return fetchMock.mock.calls
        .map(([input]) => new URL(input, 'http://localhost'))
        .filter((url) => url.pathname.endsWith('/group/groupInfo'))
        .map((url) => url.searchParams.get('groupId'))
}

afterEach(() => vi.unstubAllGlobals())

describe('AttendancePage', () => {
    // Menyudan kirilganda guruh berilmaydi — ilgari "o'quvchi yo'q" chiqardi.
    it('opens the first group when entered from the menu and lets the teacher switch', async () => {
        const fetchMock = stubApi([
            { id: 'g1', name: 'Ingliz A1' },
            { id: 'g2', name: 'Rus B1' },
        ])
        renderWithProviders(<AttendancePage />, { route: '/attendance' })

        const picker = await screen.findByRole('combobox', { name: 'Guruh' })
        await waitFor(() => expect(requestedGroupIds(fetchMock)).toContain('g1'))

        await userEvent.selectOptions(picker, 'g2')

        expect(await screen.findByText('Ali Valiyev')).toBeInTheDocument()
        expect(requestedGroupIds(fetchMock)).toContain('g2')
    })

    it('says there is no group instead of "no students" when the list is empty', async () => {
        stubApi([])
        renderWithProviders(<AttendancePage />, { route: '/attendance' })

        expect(await screen.findByText("Guruh yo'q")).toBeInTheDocument()
        expect(screen.queryByText("Bu guruhda o'quvchi yo'q")).not.toBeInTheDocument()
    })
})
