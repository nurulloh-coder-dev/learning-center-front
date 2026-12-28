import { describe, expect, it } from 'vitest'
import { useState } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import type { StudentGapPage } from '@/shared/types'
import { GapStep } from './GapStep'

const page: StudentGapPage = {
    id: 'gp1',
    imageUrl: null,
    text: 'Tom {0} a dog.\nIt is {1} and {2}.',
    gaps: [
        { index: 0, type: 'CHOICE', options: ['have', 'has'] },
        { index: 1, type: 'TEXT', options: null },
        { index: 2, type: 'TEXT', options: null },
    ],
    wordBank: ['brown', 'red', 'big'],
}

function Harness() {
    const [answers, setAnswers] = useState<Record<string, string>>({})
    return <GapStep page={page} answers={answers} onAnswer={(k, v) => setAnswers((a) => ({ ...a, [k]: v }))} />
}

describe('GapStep', () => {
    it('fills the first empty gap from the word bank and greys the used chip out', async () => {
        renderWithProviders(<Harness />)
        await userEvent.click(screen.getByRole('button', { name: 'big' }))
        expect(screen.getByRole('textbox', { name: '2-bo‘shliq' })).toHaveValue('big')
        expect(screen.getByRole('button', { name: 'big' })).toBeDisabled()

        await userEvent.click(screen.getByRole('button', { name: 'brown' }))
        expect(screen.getByRole('textbox', { name: '3-bo‘shliq' })).toHaveValue('brown')
    })

    it('puts a chip into the focused gap; another chip replaces it and the first goes back', async () => {
        renderWithProviders(<Harness />)
        await userEvent.click(screen.getByRole('textbox', { name: '3-bo‘shliq' }))
        await userEvent.click(screen.getByRole('button', { name: 'red' }))
        expect(screen.getByRole('textbox', { name: '3-bo‘shliq' })).toHaveValue('red')
        expect(screen.getByRole('textbox', { name: '2-bo‘shliq' })).toHaveValue('')

        await userEvent.click(screen.getByRole('button', { name: 'big' }))
        expect(screen.getByRole('textbox', { name: '3-bo‘shliq' })).toHaveValue('big')
        expect(screen.getByRole('button', { name: 'red' })).toBeEnabled()
        expect(screen.queryByRole('button', { name: /qaytarish/ })).not.toBeInTheDocument()
    })

    it('shows choice gaps as a list with the options as sent', () => {
        renderWithProviders(<Harness />)
        const select = screen.getByRole('combobox', { name: '1-bo‘shliq' })
        expect([...select.querySelectorAll('option')].map((o) => o.textContent)).toEqual(['', 'have', 'has'])
    })
})
