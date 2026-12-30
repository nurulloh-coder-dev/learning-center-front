import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import type { StudentGroupCardDto } from '@/shared/types'
import { MyGroupsSection } from './MyGroupsSection'

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 't', role: 'STUDENT', claims: { userId: 'u1', organizationId: 'org-a' }, permissions: [] }),
}))

const english: StudentGroupCardDto = {
    groupId: 'g1', groupName: 'EN-303', teacherName: 'Eng Teacher', room: '303', levelName: 'A1', currentLesson: '2.5',
}
const math: StudentGroupCardDto = {
    groupId: 'g2', groupName: 'Math A', teacherName: null, room: null, levelName: null, currentLesson: null,
}

function serve(groups: StudentGroupCardDto[]) {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, text: () => Promise.resolve(JSON.stringify(groups)) }))
}

const card = async (name: string) => (await screen.findByRole('heading', { name })).closest('li')!

afterEach(() => {
    vi.unstubAllGlobals()
    localStorage.clear()
})

describe('MyGroupsSection', () => {
    it('marks the current group and switches to another one', async () => {
        serve([english, math])
        renderWithProviders(<MyGroupsSection />)

        expect(within(await card('EN-303')).getByText('Hozir tanlangan')).toBeInTheDocument()
        expect(within(await card('EN-303')).getByText('2.5')).toBeInTheDocument()
        expect(within(await card('Math A')).getByText('hali boshlanmagan')).toBeInTheDocument()

        await userEvent.click(within(await card('Math A')).getByRole('button', { name: 'Shu guruhga o‘tish' }))

        expect(within(await card('Math A')).getByText('Hozir tanlangan')).toBeInTheDocument()
        expect(within(await card('EN-303')).getByRole('button', { name: 'Shu guruhga o‘tish' })).toBeInTheDocument()
    })

    it('one group: just the card, no "current" label and no switch', async () => {
        serve([english])
        renderWithProviders(<MyGroupsSection />)

        expect(await screen.findByRole('heading', { name: 'EN-303' })).toBeInTheDocument()
        expect(screen.getByText('Mening guruhim')).toBeInTheDocument()
        expect(screen.queryByText('Hozir tanlangan')).not.toBeInTheDocument()
        expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })
})
