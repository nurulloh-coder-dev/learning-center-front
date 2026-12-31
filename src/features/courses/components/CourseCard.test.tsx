import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import { renderWithProviders } from '@/test/renderWithProviders'
import { CourseCard } from './CourseCard'

describe('CourseCard', () => {
    it('kurs nomi va darajalarni tartib bilan ko‘rsatadi, kursga havola qiladi', () => {
        renderWithProviders(
            <CourseCard
                course={{
                    id: 'crs-en',
                    name: 'Ingliz tili',
                    language: null,
                    levels: [
                        { id: 'a1', name: 'A1 Beginner' },
                        { id: 'a2', name: 'A2 Elementary' },
                    ],
                }}
            />
        )

        const card = screen.getByRole('link', { name: /Ingliz tili/ })
        expect(card).toHaveAttribute('href', '/courses/crs-en')
        expect(within(card).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
            '1A1 Beginner',
            '2A2 Elementary',
        ])
        expect(within(card).getByText('Darajalar: 2')).toBeInTheDocument()
    })

    it('oltitadan ortiq darajani "yana N ta" deb qisqartiradi', () => {
        const levels = Array.from({ length: 8 }, (_, index) => ({ id: `l${index}`, name: `Daraja ${index + 1}` }))
        renderWithProviders(<CourseCard course={{ id: 'c', name: 'Matematika', language: null, levels }} />)

        expect(screen.getAllByRole('listitem')).toHaveLength(6)
        expect(screen.getByText('yana 2 ta')).toBeInTheDocument()
    })

    it('darajasi yo‘q kursda buni aytadi', () => {
        renderWithProviders(<CourseCard course={{ id: 'c', name: 'IELTS', language: null, levels: [] }} />)
        expect(screen.getByText('Hali daraja qo‘shilmagan')).toBeInTheDocument()
    })

    it('til kursida tilini belgi bilan ko‘rsatadi', () => {
        renderWithProviders(<CourseCard course={{ id: 'c', name: 'IELTS', language: 'ENGLISH', levels: [] }} />)
        expect(screen.getByText('Ingliz tili')).toBeInTheDocument()
    })
})
