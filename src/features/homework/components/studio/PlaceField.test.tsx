import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { PlaceField } from './PlaceField'

const courses = [{ id: 'en', name: 'Ingliz tili', language: 'ENGLISH' as const, levels: [{ id: 'a1', name: 'A1' }] }]

describe('PlaceField', () => {
    it('kurs va daraja tanlangan bo‘lsa qayta so‘ramaydi, faqat ko‘rsatadi', async () => {
        renderWithProviders(<PlaceField meta={{ title: '', courseId: 'en', levelId: 'a1' }} courses={courses} onChange={vi.fn()} />)

        expect(screen.getByText('Ingliz tili · A1')).toBeInTheDocument()
        expect(screen.queryByRole('combobox')).not.toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: 'O‘zgartirish' }))
        expect(screen.getAllByRole('combobox')).toHaveLength(2)
    })

    it('tanlanmagan bo‘lsa tanlash maydonlarini ko‘rsatadi', () => {
        renderWithProviders(<PlaceField meta={{ title: '', courseId: '', levelId: '' }} courses={courses} onChange={vi.fn()} />)
        expect(screen.getAllByRole('combobox')).toHaveLength(2)
    })

    // Backend vazifani boshqa kursga ko'chirmaydi — saqlangan vazifada faqat daraja almashadi.
    it('saqlangan vazifada kurs qulf, daraja shu kurs ichida tanlanadi', async () => {
        const onChange = vi.fn()
        const twoLevels = [{ id: 'en', name: 'Ingliz tili', language: 'ENGLISH' as const, levels: [{ id: 'a1', name: 'A1' }, { id: 'a2', name: 'A2' }] }]
        renderWithProviders(<PlaceField meta={{ title: '', courseId: 'en', levelId: 'a1' }} courses={twoLevels} onChange={onChange} courseLocked />)

        await userEvent.click(screen.getByRole('button', { name: 'O‘zgartirish' }))

        expect(screen.queryByRole('combobox', { name: 'Kurs' })).not.toBeInTheDocument()
        expect(screen.getByText('Ingliz tili')).toBeInTheDocument()
        await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Daraja' }), 'a2')
        expect(onChange).toHaveBeenCalledWith({ title: '', courseId: 'en', levelId: 'a2' })
    })
})
