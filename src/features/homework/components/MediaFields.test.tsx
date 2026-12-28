import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/test/renderWithProviders'
import { mockApi } from '../pages/homeworkTestApi'
import { AudioField, ImageField } from './MediaFields'

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 't', role: 'TEACHER', claims: {}, permissions: ['HOMEWORK_MANAGEMENT'] }),
}))

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
})

function ImageHarness() {
    const [url, setUrl] = useState('')
    return <ImageField value={url} onChange={setUrl} />
}

function AudioHarness() {
    const [key, setKey] = useState('')
    return <><AudioField value={key} onChange={setKey} /><output>{key}</output></>
}

const fileInput = (accept: RegExp) =>
    [...document.querySelectorAll<HTMLInputElement>('input[type=file]')].find((i) => accept.test(i.accept))!

describe('ImageField', () => {
    it('uploads the picked file to /image/homework and fills in the link', async () => {
        const fetchMock = mockApi((url) =>
            url.pathname.endsWith('/image/homework') ? { body: { id: null, imageUrl: 'https://cdn/x.png', originalFileName: 'x.png' } } : undefined)
        renderWithProviders(<ImageHarness />)

        await userEvent.upload(fileInput(/image\/png/), new File(['x'], 'x.png', { type: 'image/png' }))

        await waitFor(() => expect(screen.getByRole('textbox', { name: /Rasm havolasi/ })).toHaveValue('https://cdn/x.png'))
        const [, init] = fetchMock.mock.calls.find(([u]) => String(u).includes('/image/homework'))!
        expect(init?.method).toBe('POST')
        expect((init?.body as FormData).get('file')).toBeInstanceOf(File)
    })
})

describe('AudioField', () => {
    it('stores the returned key, not the file name', async () => {
        mockApi((url) =>
            url.pathname.endsWith('/audio/homework') ? { body: { key: 'k-1.mp3', url: 'https://cdn/k-1.mp3', originalFileName: 'a.mp3' } } : undefined)
        renderWithProviders(<AudioHarness />)

        await userEvent.upload(fileInput(/mp3/), new File(['x'], 'a.mp3', { type: 'audio/mpeg' }))

        await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('k-1.mp3'))
        expect(screen.getByRole('button', { name: 'Boshqa audio yuklash' })).toBeInTheDocument()
    })

    it('stops a file over 15 MB before sending it', async () => {
        const fetchMock = mockApi(() => undefined)
        renderWithProviders(<AudioHarness />)

        const big = new File(['x'], 'big.mp3', { type: 'audio/mpeg' })
        Object.defineProperty(big, 'size', { value: 16 * 1024 * 1024 })
        await userEvent.upload(fileInput(/mp3/), big)

        expect(screen.getByRole('alert')).toHaveTextContent('15 MB')
        expect(fetchMock).not.toHaveBeenCalled()
    })
})
