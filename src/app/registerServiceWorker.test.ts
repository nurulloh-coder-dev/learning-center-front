import { afterEach, describe, expect, it, vi } from 'vitest'
import { registerServiceWorker } from './registerServiceWorker'

function stubServiceWorker() {
    const register = vi.fn(() => Promise.resolve({}))
    Object.defineProperty(navigator, 'serviceWorker', { value: { register }, configurable: true })
    return register
}

afterEach(() => {
    vi.unstubAllEnvs()
    Reflect.deleteProperty(navigator, 'serviceWorker')
})

describe('registerServiceWorker', () => {
    it('production build’da sahifa yuklangach /sw.js ni ro‘yxatdan o‘tkazadi', () => {
        vi.stubEnv('PROD', true)
        const register = stubServiceWorker()

        registerServiceWorker()
        window.dispatchEvent(new Event('load'))

        expect(register).toHaveBeenCalledWith('/sw.js')
    })

    // Dev serverda SW eski modullarni ushlab qolib, Fast Refresh bilan to'qnashadi.
    it('dev rejimda hech narsa qilmaydi', () => {
        vi.stubEnv('PROD', false)
        const register = stubServiceWorker()

        registerServiceWorker()
        window.dispatchEvent(new Event('load'))

        expect(register).not.toHaveBeenCalled()
    })
})
