import { apiFetch } from '@/shared/api'
import type { GroupNameDto, GroupOverviewDto, Page } from '@/shared/types'

export interface GroupOption {
    value: string
    label: string
}

/** O'qituvchining o'z guruhlari: backend `/group/groups` ni kirgan odamga qarab filtrlaydi. */
export async function fetchTeacherGroupNames(token: string): Promise<GroupNameDto[]> {
    return (await apiFetch<GroupNameDto[]>('/group/groups', { token })) ?? []
}

/**
 * Administrator uchun hamma guruhlar. `/group/groups` unga bo'sh ro'yxat
 * qaytaradi (u o'qituvchi emas), shuning uchun sahifalangan `/group`.
 */
export async function fetchAllGroupOptions(token: string): Promise<GroupOption[]> {
    const data = await apiFetch<Page<GroupOverviewDto>>('/group', { token, params: { page: 0, size: 200 } })
    return (data?.content ?? []).map((group) => ({ value: group.id, label: group.name || group.id }))
}
