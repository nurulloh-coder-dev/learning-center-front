import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '@/test/renderWithProviders'
import { HomeworkCard } from './HomeworkCard'

describe('HomeworkCard', () => {
    it('shows the picked group’s latest homework with its progress', () => {
        renderWithProviders(<HomeworkCard item={{ assignmentId: 'a1', homeworkTitle: '2.5', assignedDate: '2026-12-30', percentDone: 40 }}
            isLoading={false} error={null} />)

        expect(screen.getByRole('button', { name: /2\.5/ })).toHaveTextContent('40%')
        expect(screen.getByRole('progressbar', { name: '2.5 vazifasi bo‘yicha natija' })).toHaveAttribute('value', '40')
    })

    it('says there is no homework when the group has none', () => {
        renderWithProviders(<HomeworkCard item={null} isLoading={false} error={null} />)

        expect(screen.getByText('Hozircha uy vazifasi yo‘q')).toBeInTheDocument()
    })
})
