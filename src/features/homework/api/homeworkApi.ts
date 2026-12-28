import { apiFetch } from '@/shared/api'
import type {
    AttemptDto,
    AttemptRequest,
    AudioUploadDto,
    ContentDto,
    CourseDto,
    CreateHomeworkDto,
    HomeworkDto,
    HomeworkImageDto,
    HomeworkUpdateDto,
    Page,
    StudentAssignmentViewDto,
} from '@/shared/types'

export interface HomeworkFilter {
    courseId?: string
    levelId?: string
    title?: string
    page: number
    size?: number
}

export function fetchHomeworkPage(token: string, { courseId, levelId, title, page, size = 20 }: HomeworkFilter) {
    return apiFetch<Page<HomeworkDto>>('/homework', {
        token,
        params: { courseId, levelId, title: title?.trim() || undefined, page, size, sort: 'title' },
    })
}

export function fetchHomework(token: string, id: string) {
    return apiFetch<HomeworkDto>(`/homework/${id}`, { token })
}

export function createHomework(token: string, body: CreateHomeworkDto) {
    return apiFetch<HomeworkDto>('/homework', { method: 'POST', token, body })
}

export function updateHomework(token: string, id: string, body: HomeworkUpdateDto) {
    return apiFetch<HomeworkDto>(`/homework/${id}`, { method: 'PUT', token, body })
}

/** Bitta bo'limni qo'shish (`id: null`) yoki tahrirlash. Javob — butun vazifa. */
export function upsertContent(token: string, id: string, body: ContentDto) {
    return apiFetch<HomeworkDto>(`/homework/${id}/content`, { method: 'PUT', token, body })
}

export function deleteContent(token: string, id: string, contentId: string) {
    return apiFetch(`/homework/${id}/content/${contentId}`, { method: 'DELETE', token })
}

export function deleteHomework(token: string, id: string) {
    return apiFetch(`/homework/${id}`, { method: 'DELETE', token })
}

/** Kurslar darajalari bilan keladi — kurs/daraja tanlagichi uchun alohida so'rov kerak emas. */
export async function fetchCourseOptions(token: string): Promise<CourseDto[]> {
    const page = await apiFetch<Page<CourseDto>>('/course', { token, params: { page: 0, size: 200 } })
    return page?.content ?? []
}

export function fetchAssignmentView(token: string, assignmentId: string) {
    return apiFetch<StudentAssignmentViewDto>(`/student/assignment/${assignmentId}`, { token })
}

export function submitAttempt(token: string, body: AttemptRequest) {
    return apiFetch<AttemptDto>('/attempt', { method: 'POST', token, body })
}

/** Vazifa rasmi (jpg/png, ≤ 2 MB) — profil rasmiga tegmaydi. Javobdagi `imageUrl` vazifaga yoziladi. */
export function uploadHomeworkImage(token: string, file: File) {
    const body = new FormData()
    body.append('file', file)
    return apiFetch<HomeworkImageDto>('/image/homework', { method: 'POST', token, body })
}

/** Test sahifasining audiosi (mp3/m4a, ≤ 15 MB). */
export function uploadHomeworkAudio(token: string, file: File) {
    const body = new FormData()
    body.append('file', file)
    return apiFetch<AudioUploadDto>('/audio/homework', { method: 'POST', token, body })
}
