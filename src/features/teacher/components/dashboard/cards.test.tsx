import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/renderWithProviders'
import { AttentionCard } from './AttentionCard'
import { KpiCards } from './KpiCards'

describe('KpiCards', () => {
    it('kelmagan qiymatni 0 emas, "—" deb ko\'rsatadi', () => {
        renderWithProviders(<KpiCards stats={{ activeStudents: 0 }} />)
        expect(screen.getByText('0')).toBeInTheDocument()
        expect(screen.getAllByText('—')).toHaveLength(3)
    })
})

describe('AttentionCard', () => {
    const low = { student: { id: 'a', userDto: { fullName: 'Islom Qodirov' } }, rate: 40, missed: 3 }

    it("o'quvchi bosilganda uni tanlaydi", async () => {
        const onSelect = vi.fn()
        renderWithProviders(<AttentionCard items={[low]} hasRecords isLoading={false} onSelect={onSelect} />)
        await userEvent.click(screen.getByRole('button', { name: /Islom Qodirov/ }))
        expect(onSelect).toHaveBeenCalledWith(low.student)
    })

    it("davomati past o'quvchi bo'lmasa shuni aytadi", () => {
        renderWithProviders(<AttentionCard items={[]} hasRecords isLoading={false} onSelect={vi.fn()} />)
        expect(screen.getByText('Davomati past o‘quvchi yo‘q.')).toBeInTheDocument()
    })

    it("davomat belgilanmagan bo'lsa \"muammo yo'q\" demaydi", () => {
        renderWithProviders(<AttentionCard items={[]} hasRecords={false} isLoading={false} onSelect={vi.fn()} />)
        expect(screen.getByText('Shu oyda davomat hali belgilanmagan.')).toBeInTheDocument()
    })
})
