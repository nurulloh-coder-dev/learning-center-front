import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { CourseFormModal } from './CourseFormModal'

describe('CourseFormModal', () => {
    it('sends the picked language with the name', async () => {
        const onSubmit = vi.fn()
        renderWithProviders(<CourseFormModal mode="create" isSaving={false} error={null} onSubmit={onSubmit} onClose={vi.fn()} />)

        await userEvent.type(screen.getByRole('textbox', { name: 'Kurs nomi' }), 'Koreys tili kursi')
        await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Kurs tili' }), 'KOREAN')
        await userEvent.click(screen.getByRole('button', { name: 'Saqlash' }))

        expect(onSubmit).toHaveBeenCalledWith('Koreys tili kursi', 'KOREAN')
    })

    it('an empty language means "not a language course" and is sent as null', async () => {
        const onSubmit = vi.fn()
        renderWithProviders(<CourseFormModal mode="create" isSaving={false} error={null} onSubmit={onSubmit} onClose={vi.fn()} />)

        expect(screen.getByRole('combobox', { name: 'Kurs tili' })).toHaveDisplayValue('Til kursi emas')
        await userEvent.type(screen.getByRole('textbox', { name: 'Kurs nomi' }), 'Matematika')
        await userEvent.click(screen.getByRole('button', { name: 'Saqlash' }))

        expect(onSubmit).toHaveBeenCalledWith('Matematika', null)
    })

    it('editing starts from the course’s current language', () => {
        renderWithProviders(<CourseFormModal mode="edit" initialName="IELTS" initialLanguage="ENGLISH" isSaving={false}
            error={null} onSubmit={vi.fn()} onClose={vi.fn()} />)

        expect(screen.getByRole('combobox', { name: 'Kurs tili' })).toHaveDisplayValue('Ingliz tili')
    })
})
