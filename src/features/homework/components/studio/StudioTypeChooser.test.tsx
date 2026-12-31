import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '@/test/renderWithProviders'
import { StudioTypeChooser } from './StudioTypeChooser'

describe('StudioTypeChooser', () => {
    it('offers all three section types in a language course', () => {
        renderWithProviders(<StudioTypeChooser onPick={vi.fn()} />)
        expect(screen.getByRole('button', { name: /Lug.at/ })).toBeInTheDocument()
    })

    it('has no vocab type for a course without a language', () => {
        renderWithProviders(<StudioTypeChooser onPick={vi.fn()} vocabAllowed={false} />)

        expect(screen.queryByRole('button', { name: /Lug.at/ })).not.toBeInTheDocument()
        expect(screen.getAllByRole('button')).toHaveLength(2)
    })
})
