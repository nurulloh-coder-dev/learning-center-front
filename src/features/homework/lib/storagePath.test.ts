import { describe, expect, it } from 'vitest'
import { newHomeworkPath, storagePath } from './storagePath'

describe('storagePath', () => {
    it('keeps the course and level in the address', () => {
        expect(storagePath()).toBe('/homework')
        expect(storagePath('c1')).toBe('/homework?course=c1')
        expect(storagePath('c1', 'l1')).toBe('/homework?course=c1&level=l1')
    })

    it('ignores a level without a course', () => {
        expect(storagePath(null, 'l1')).toBe('/homework')
    })

    it('builds the new-homework link with the same choice', () => {
        expect(newHomeworkPath('c1', 'l1')).toBe('/homework/new?course=c1&level=l1')
        expect(newHomeworkPath()).toBe('/homework/new')
    })
})
