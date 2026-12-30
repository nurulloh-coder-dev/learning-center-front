import { describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import type { StudentGroupCardDto } from '@/shared/types'
import { MyGroupCards } from './MyGroupCards'

const english: StudentGroupCardDto = {
    groupId: 'g1', groupName: 'EN-303', teacherName: 'Eng Teacher', room: '303', levelName: 'A1', currentLesson: '2.5',
}
const math: StudentGroupCardDto = {
    groupId: 'g2', groupName: 'Math A', teacherName: null, room: null, levelName: null, currentLesson: null,
}

const card = (name: string) => screen.getByRole('heading', { name }).closest('li')!

describe('MyGroupCards', () => {
    it('marks the current group and offers a switch on the other one', async () => {
        const onSwitch = vi.fn()
        renderWithProviders(<MyGroupCards groups={[english, math]} activeGroupId="g1" onSwitch={onSwitch} isLoading={false} error={null} />)

        expect(screen.getByRole('heading', { name: 'Guruhlarim' })).toBeInTheDocument()
        expect(within(card('EN-303')).getByText('Hozir tanlangan')).toBeInTheDocument()
        expect(within(card('EN-303')).queryByRole('button')).not.toBeInTheDocument()
        expect(within(card('EN-303')).getByText('2.5')).toBeInTheDocument()

        await userEvent.click(within(card('Math A')).getByRole('button', { name: 'Shu guruhga o‘tish' }))
        expect(onSwitch).toHaveBeenCalledWith('g2')
    })

    it('shows a group with no lessons yet and missing fields as dashes', () => {
        renderWithProviders(<MyGroupCards groups={[english, math]} activeGroupId="g1" onSwitch={() => {}} isLoading={false} error={null} />)

        expect(within(card('Math A')).getByText('hali boshlanmagan')).toBeInTheDocument()
        expect(within(card('Math A')).getAllByText('—')).toHaveLength(2)
    })

    it('a single group gets no badge and no switch button', () => {
        renderWithProviders(<MyGroupCards groups={[english]} activeGroupId="g1" onSwitch={() => {}} isLoading={false} error={null} />)

        expect(screen.getByRole('heading', { name: 'Mening guruhim' })).toBeInTheDocument()
        expect(screen.queryByText('Hozir tanlangan')).not.toBeInTheDocument()
        expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })
})
