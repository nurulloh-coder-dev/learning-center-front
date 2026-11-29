import { describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { TimeWheel } from './TimeWheel'

describe('TimeWheel', () => {
    it('soat yoki daqiqa bosilganda "HH:mm" qaytaradi', async () => {
        const onChange = vi.fn()
        renderWithProviders(<TimeWheel label="Boshlanish" value="09:00" onChange={onChange} />)
        await userEvent.click(screen.getByRole('button', { name: 'Boshlanish: 09:00' }))

        await userEvent.click(within(screen.getByRole('listbox', { name: /soat/i })).getByRole('option', { name: '10' }))
        expect(onChange).toHaveBeenLastCalledWith('10:00')

        await userEvent.click(within(screen.getByRole('listbox', { name: /daqiqa/i })).getByRole('option', { name: '30' }))
        expect(onChange).toHaveBeenLastCalledWith('09:30')
    })

    it('daqiqa faqat 10 qadamli, eski "10:14" 10:10 bo’lib ko’rinadi', async () => {
        renderWithProviders(<TimeWheel label="Boshlanish" value="10:14:00" onChange={vi.fn()} />)
        await userEvent.click(screen.getByRole('button', { name: 'Boshlanish: 10:10' }))

        const minutes = within(screen.getByRole('listbox', { name: /daqiqa/i })).getAllByRole('option')
        expect(minutes.map((option) => option.textContent)).toEqual(['00', '10', '20', '30', '40', '50'])
        expect(within(screen.getByRole('listbox', { name: /soat/i })).getByRole('option', { selected: true })).toHaveTextContent('10')
        expect(within(screen.getByRole('listbox', { name: /daqiqa/i })).getByRole('option', { selected: true })).toHaveTextContent('10')
    })

    // Ochiq g'ildirak formani aylantirayotgan barmoqni ushlab qolardi.
    it('yopiq turadi va bosilgandagina ochiladi; label ichida tanlov uni yopmaydi', async () => {
        const onChange = vi.fn()
        renderWithProviders(
            <label>
                Boshlanish
                <TimeWheel label="Boshlanish" value="09:00" onChange={onChange} />
            </label>
        )
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: 'Boshlanish: 09:00' }))
        await userEvent.click(within(screen.getByRole('listbox', { name: /soat/i })).getByRole('option', { name: '11' }))

        expect(onChange).toHaveBeenLastCalledWith('11:00')
        expect(screen.getByRole('listbox', { name: /soat/i })).toBeInTheDocument()
    })
})
