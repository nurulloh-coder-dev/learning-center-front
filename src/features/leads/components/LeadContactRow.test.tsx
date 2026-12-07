import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import type { LeadDto } from '@/shared/types'
import { LeadContactRow } from './LeadContactRow'

const lead: LeadDto = { id: 'l1', version: 2, fullName: 'Ali', phone: '+998901234567' }

function setup(overrides: Partial<LeadDto>, myName = 'Harry Kane') {
    const start = vi.fn()
    const end = vi.fn()
    renderWithProviders(
        <LeadContactRow lead={{ ...lead, ...overrides }} me={{ name: myName }} contactors={{}} busyId={null} start={start} end={end} />
    )
    return { start, end }
}

describe('LeadContactRow', () => {
    it('hech kim gaplashmayotganda "Bog‘lanish" tugmasi suhbatni boshlaydi', async () => {
        const { start } = setup({ contacting: false })

        await userEvent.click(screen.getByRole('button', { name: 'Bog‘lanish' }))

        expect(start).toHaveBeenCalledWith(expect.objectContaining({ id: 'l1', version: 2 }))
    })

    it('boshqa xodim gaplashayotganda uning ismi chiqadi va tugmalar yo‘q', () => {
        setup({ contacting: true, lastContactedBy: 'Ali Valiyev' })

        expect(screen.getByRole('status')).toHaveTextContent('Ali Valiyev bog‘lanyapti')
        expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })

    it('o‘zim gaplashayotganimda "Tugatish" chiqadi', async () => {
        const { end } = setup({ contacting: true, lastContactedBy: 'Harry Kane' })

        expect(screen.getByRole('status')).toHaveTextContent('Siz bog‘lanyapsiz')
        await userEvent.click(screen.getByRole('button', { name: 'Tugatish' }))
        expect(end).toHaveBeenCalled()
    })

    it('suhbat tugagach oxirgi aloqa qilgan xodim ko‘rinadi', () => {
        setup({ contacting: false, lastContactedBy: 'Ali Valiyev' })

        expect(screen.getByText('Oxirgi aloqa: Ali Valiyev')).toBeInTheDocument()
    })
})
