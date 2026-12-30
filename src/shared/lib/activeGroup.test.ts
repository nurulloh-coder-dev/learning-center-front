import { afterEach, describe, expect, it } from 'vitest'
import { activeGroupKey, pickActiveGroup, readActiveGroup, saveActiveGroup } from './activeGroup'

afterEach(() => localStorage.clear())

describe('pickActiveGroup', () => {
    it('keeps the saved group while the student is still in it', () => {
        expect(pickActiveGroup(['g1', 'g2'], 'g2')).toBe('g2')
    })

    it('falls back to the first (oldest) group when nothing or a left group is saved', () => {
        expect(pickActiveGroup(['g1', 'g2'], '')).toBe('g1')
        expect(pickActiveGroup(['g1', 'g2'], 'gone')).toBe('g1')
        expect(pickActiveGroup([], 'g1')).toBe('')
    })
})

describe('active group storage', () => {
    it('keeps one choice per user and centre', () => {
        saveActiveGroup(activeGroupKey('u1', 'org-a'), 'g1')
        saveActiveGroup(activeGroupKey('u1', 'org-b'), 'g9')

        expect(readActiveGroup(activeGroupKey('u1', 'org-a'))).toBe('g1')
        expect(readActiveGroup(activeGroupKey('u1', 'org-b'))).toBe('g9')
        expect(readActiveGroup(activeGroupKey('u2', 'org-a'))).toBe('')
    })
})
