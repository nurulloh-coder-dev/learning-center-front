import { vi } from 'vitest'

type Handler = (url: URL, init: RequestInit | undefined) => { status?: number; body?: unknown } | undefined

/**
 * Sahifa testlari uchun soxta `fetch`: har so'rov `handler` ga beriladi,
 * u `undefined` qaytarsa — bo'sh ro'yxat. Chaqiruvlar `fetch.mock.calls` da qoladi.
 */
export function mockApi(handler: Handler) {
    const fetchMock = vi.fn((input: string | URL | Request, init?: RequestInit) => {
        const raw = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
        const url = new URL(raw, 'http://localhost')
        const result = handler(url, init) ?? { body: [] }
        const status = result.status ?? 200
        const text = result.body === undefined ? '' : JSON.stringify(result.body)
        return Promise.resolve({
            ok: status < 400,
            status,
            headers: new Headers({ 'content-type': 'application/json' }),
            text: () => Promise.resolve(text),
            json: () => Promise.resolve(result.body),
        } as Response)
    })
    vi.stubGlobal('fetch', fetchMock)
    return fetchMock
}
