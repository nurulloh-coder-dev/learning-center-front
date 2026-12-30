import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchMyAssignment, fetchMyGroupCards, fetchMyStudent } from './studentApi'

function mockFetch(text: string) {
    const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        text: () => Promise.resolve(text),
        json: () => Promise.resolve(JSON.parse(text || '{}')),
    })
    vi.stubGlobal('fetch', fetchMock)
    return fetchMock
}

beforeEach(() => vi.unstubAllGlobals())
afterEach(() => vi.restoreAllMocks())

describe('fetchMyStudent', () => {
    // Ilgari bu ma'lumot `/student/phone?phone=…` dan olinardi — u endpoint
    // adminlar uchun va o'quvchiga 403 qaytarardi.
    it('o‘quvchining o‘z yozuvini `/student/me` dan oladi', async () => {
        const fetchMock = mockFetch('{"id":"st-1","parentPhone":"+998901112233"}')

        const student = await fetchMyStudent('fake-token')

        expect(String(fetchMock.mock.calls[0][0])).toBe('/api/v1/student/me')
        expect(student?.id).toBe('st-1')
    })

    it('telefon raqamini so‘rov parametriga qo‘shmaydi', async () => {
        const fetchMock = mockFetch('{"id":"st-1"}')

        await fetchMyStudent('fake-token')

        expect(String(fetchMock.mock.calls[0][0])).not.toContain('phone')
    })
})

describe('group-scoped student requests', () => {
    it('asks for the picked group’s homework only', async () => {
        const fetchMock = mockFetch('{"assignmentId":"a1","homeworkTitle":"1.2","assignedDate":"2026-12-30","percentDone":0}')

        const item = await fetchMyAssignment('fake-token', 'g-2')

        expect(String(fetchMock.mock.calls[0][0])).toBe('/api/v1/student/assignment?groupId=g-2')
        expect(item?.assignmentId).toBe('a1')
    })

    it('an empty answer means the group has no homework', async () => {
        mockFetch('')

        expect(await fetchMyAssignment('fake-token', 'g-2')).toBeNull()
    })

    it('reads the group cards from `/student/groups`', async () => {
        const fetchMock = mockFetch('[{"groupId":"g1","groupName":"EN-303","teacherName":null,"room":null,"levelName":null,"currentLesson":"1.1"}]')

        const cards = await fetchMyGroupCards('fake-token')

        expect(String(fetchMock.mock.calls[0][0])).toBe('/api/v1/student/groups')
        expect(cards[0].currentLesson).toBe('1.1')
    })
})
