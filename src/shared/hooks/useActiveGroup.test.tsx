import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { createTestQueryClient } from '@/test/renderWithProviders'
import { useActiveGroup } from './useActiveGroup'

const cards = [
    { groupId: 'g1', groupName: 'EN-303', teacherName: null, room: null, levelName: null, currentLesson: null },
    { groupId: 'g2', groupName: 'Math A', teacherName: null, room: null, levelName: null, currentLesson: null },
]
const claims = { userId: 'u1', organizationId: 'org-a' }

function wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={createTestQueryClient()}>{children}</QueryClientProvider>
}

beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, text: () => Promise.resolve(JSON.stringify(cards)) }))
})
afterEach(() => {
    vi.unstubAllGlobals()
    localStorage.clear()
})

describe('useActiveGroup', () => {
    it('reads the cards from `/student/groups` and starts on the oldest group', async () => {
        const { result } = renderHook(() => useActiveGroup('t', claims), { wrapper })

        await waitFor(() => expect(result.current.activeGroupId).toBe('g1'))
        expect(String(vi.mocked(fetch).mock.calls[0][0])).toBe('/api/v1/student/groups')
    })

    it('a switch made in settings is still there when the dashboard opens', async () => {
        const settings = renderHook(() => useActiveGroup('t', claims), { wrapper })
        await waitFor(() => expect(settings.result.current.groups).toHaveLength(2))
        act(() => settings.result.current.switchGroup('g2'))
        expect(settings.result.current.activeGroupId).toBe('g2')
        settings.unmount()

        const dashboard = renderHook(() => useActiveGroup('t', claims), { wrapper })
        await waitFor(() => expect(dashboard.result.current.activeGroupId).toBe('g2'))
    })
})
