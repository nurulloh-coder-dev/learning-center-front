import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import type { StudentContent } from '@/shared/types'
import { ContentRunner } from './ContentRunner'

const content: StudentContent = {
    type: 'MULTIPLE_CHOICE',
    id: 'c2',
    pages: [
        { id: 'p1', passage: 'Tom has a brown dog.', imageUrl: null, audioUrl: null,
            questions: [{ id: 'q1', question: 'Colour?', options: ['black', 'brown'] }] },
        { id: 'p2', passage: null, imageUrl: null, audioUrl: null,
            questions: [{ id: 'q2', question: 'Synonym of angry?', options: ['calm', 'furious'] }] },
    ],
}

function mockAttempt() {
    const fetchMock = vi.fn((_url: string, init?: RequestInit) => {
        const sent = JSON.parse(String(init?.body ?? '{}'))
        const body = { assignmentId: sent.assignmentId, contentId: sent.contentId, correctPercentage: 50, attemptCount: 1,
            results: { q1: true, q2: false } }
        return Promise.resolve({ ok: true, status: 200, text: () => Promise.resolve(JSON.stringify(body)), json: () => Promise.resolve(body) })
    })
    vi.stubGlobal('fetch', fetchMock)
    return fetchMock
}

afterEach(() => vi.unstubAllGlobals())

describe('ContentRunner', () => {
    it('keeps answers on Back and submits the whole content once with original indexes', async () => {
        const fetchMock = mockAttempt()
        renderWithProviders(<ContentRunner token="t" assignmentId="ha1" content={content} lang="en-US" title="1.1 · Test" onExit={() => {}} />)

        expect(screen.getByText(/1 \/ 2/)).toBeInTheDocument()
        await userEvent.click(screen.getByRole('radio', { name: /brown/ }))
        await userEvent.click(screen.getByRole('button', { name: 'Keyingi' }))
        await userEvent.click(screen.getByRole('button', { name: 'Orqaga' }))
        expect(screen.getByRole('radio', { name: /brown/ })).toBeChecked()
        await userEvent.click(screen.getByRole('button', { name: 'Keyingi' }))

        // Javobsiz savol bilan "Tugatish" avval ogohlantiradi, so'rov ketmaydi.
        await userEvent.click(screen.getByRole('button', { name: 'Tugatish' }))
        expect(screen.getByRole('alert')).toHaveTextContent('1 ta savol javobsiz')
        expect(fetchMock).not.toHaveBeenCalled()

        await userEvent.click(screen.getByRole('radio', { name: /calm/ }))
        await userEvent.click(screen.getByRole('button', { name: 'Tugatish' }))

        await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))
        const [url, init] = fetchMock.mock.calls[0]
        expect(String(url)).toContain('/attempt')
        expect(JSON.parse(String(init?.body))).toEqual({ assignmentId: 'ha1', contentId: 'c2', answers: { q1: '1', q2: '0' } })

        expect(await screen.findByText('50%')).toBeInTheDocument()
        expect(screen.getByText('Javobingiz: brown')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Qayta ishlash' })).toBeInTheDocument()
    })
})
