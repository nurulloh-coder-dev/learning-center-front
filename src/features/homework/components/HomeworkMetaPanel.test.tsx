import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { HomeworkMetaPanel } from './HomeworkMetaPanel'

const courses = [{ id: 'en', name: 'Ingliz tili', levels: [{ id: 'a1', name: 'A1' }] }]

describe('HomeworkMetaPanel', () => {
    it('kurs va daraja tanlangan bo‘lsa qayta so‘ramaydi, faqat ko‘rsatadi', async () => {
        renderWithProviders(<HomeworkMetaPanel meta={{ title: '', courseId: 'en', levelId: 'a1' }} courses={courses} onChange={vi.fn()} />)

        expect(screen.getByText('Ingliz tili · A1')).toBeInTheDocument()
        expect(screen.queryByRole('combobox')).not.toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: 'O‘zgartirish' }))
        expect(screen.getAllByRole('combobox')).toHaveLength(2)
    })

    it('tanlanmagan bo‘lsa tanlash maydonlarini ko‘rsatadi', () => {
        renderWithProviders(<HomeworkMetaPanel meta={{ title: '', courseId: '', levelId: '' }} courses={courses} onChange={vi.fn()} />)
        expect(screen.getAllByRole('combobox')).toHaveLength(2)
    })
})
