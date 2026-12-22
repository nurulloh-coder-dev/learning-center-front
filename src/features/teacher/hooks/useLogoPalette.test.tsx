import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useLogoPalette } from './useLogoPalette'

describe('useLogoPalette', () => {
    it("sahifa ochiqligida palitrani qo'yadi, chiqqanda oladi — boshqa sahifalar rangi o'zgarmaydi", () => {
        const { unmount } = renderHook(() => useLogoPalette())
        expect(document.documentElement).toHaveAttribute('data-palette', 'logo')
        unmount()
        expect(document.documentElement).not.toHaveAttribute('data-palette')
    })
})
