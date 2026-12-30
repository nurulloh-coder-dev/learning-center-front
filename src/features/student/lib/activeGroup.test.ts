import { afterEach, describe, expect, it } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { activeGroupKey, pickActiveGroup, readActiveGroup, saveActiveGroup } from './activeGroup'
import { useActiveGroup } from '../hooks/useActiveGroup'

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

    it('a switch survives a reload of the page', () => {
        const claims = { userId: 'u1', organizationId: 'org-a' }
        const first = renderHook(() => useActiveGroup(claims, ['g1', 'g2']))
        expect(first.result.current.activeGroupId).toBe('g1')

        act(() => first.result.current.switchGroup('g2'))
        expect(first.result.current.activeGroupId).toBe('g2')
        first.unmount()

        const again = renderHook(() => useActiveGroup(claims, ['g1', 'g2']))
        expect(again.result.current.activeGroupId).toBe('g2')
    })
})
