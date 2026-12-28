import { describe, expect, it } from 'vitest'
import { compressImage, fitSize, MAX_IMAGE_BYTES } from './compressImage'

describe('fitSize', () => {
    it('shrinks the long side and keeps the ratio', () => {
        expect(fitSize(4000, 3000)).toEqual({ width: 1600, height: 1200 })
        expect(fitSize(3000, 4000)).toEqual({ width: 1200, height: 1600 })
    })

    it('never enlarges a small image', () => {
        expect(fitSize(800, 600)).toEqual({ width: 800, height: 600 })
    })
})

describe('compressImage', () => {
    it('returns a file that already fits unchanged', async () => {
        const file = new File([new Uint8Array(1000)], 'a.png', { type: 'image/png' })
        expect(await compressImage(file)).toBe(file)
    })

    it('falls back to the original when the browser cannot read it', async () => {
        const file = new File([new Uint8Array(MAX_IMAGE_BYTES + 1)], 'big.jpg', { type: 'image/jpeg' })
        expect(await compressImage(file)).toBe(file)
    })
})
