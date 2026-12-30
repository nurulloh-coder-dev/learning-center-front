import { apiFetch } from './httpClient'
import type { StudentGroupCardDto } from '@/shared/types'

/**
 * Kirgan o'quvchining guruh kartalari: guruh, o'qituvchi, xona, daraja va hozirgi
 * dars. O'quvchi paneli (hozirgi guruh) va sozlamalar (guruh almashtirish) ishlatadi.
 */
export async function fetchMyGroupCards(token: string): Promise<StudentGroupCardDto[]> {
    return (await apiFetch<StudentGroupCardDto[]>('/student/groups', { token })) ?? []
}
