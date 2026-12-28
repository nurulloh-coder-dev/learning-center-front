import { apiFetch } from '@/shared/api'
import type { CourseDto, CourseWriteDto, Page } from '@/shared/types'

/**
 * Markazdagi kurslar soni kichik (o'ntacha) — sahifalash o'rniga bitta katta
 * sahifa so'raladi, kartalar ro'yxati to'liq chiqsin.
 */
export async function fetchCourses(token: string): Promise<CourseDto[]> {
    const page = await apiFetch<Page<CourseDto>>('/course', { token, params: { page: 0, size: 200 } })
    return page?.content ?? []
}

export function fetchCourse(token: string, id: string) {
    return apiFetch<CourseDto>(`/course/${id}`, { token })
}

export function createCourse(token: string, body: CourseWriteDto) {
    return apiFetch<CourseDto>('/course', { method: 'POST', token, body })
}

export function updateCourse(token: string, id: string, body: CourseWriteDto) {
    return apiFetch<CourseDto>(`/course/${id}`, { method: 'PUT', token, body })
}

/** Darajasi bor kursni backend o'chirmaydi (409) — xato matni serverdan keladi. */
export function deleteCourse(token: string, id: string) {
    return apiFetch(`/course/${id}`, { method: 'DELETE', token })
}
