import { apiFetch } from '@/shared/api'
import type { GroupOverviewDto, GroupLevelNameDto, LeadCreateDto, LeadDto, LeadRejectDto, LeadStatus, LeadUpdateDto, Page } from '@/shared/types'

const ENDPOINT = '/leads'

export async function fetchGroupOptions(token: string) {
    const data = await apiFetch<Page<GroupOverviewDto>>('/group', { token, params: { page: 0, size: 200 } })
    return (data?.content ?? []).map((group) => ({ value: group.id, label: group.name || group.id }))
}

export async function fetchLeadCourseOptions(token: string) {
    const data = await apiFetch<GroupLevelNameDto[]>('/group-level/names', { token })
    return (data ?? []).map((level) => ({ value: level.id, label: level.name || level.id }))
}

export interface LeadListParams {
    page: number
    size: number
    search?: string
    status?: LeadStatus | ''
    [param: string]: string | number | undefined
}

export function fetchLeads(token: string, params: LeadListParams) {
    return apiFetch<Page<LeadDto>>(ENDPOINT, { token, params })
}

export function createLead(token: string, body: LeadCreateDto) {
    return apiFetch<LeadDto>(ENDPOINT, { method: 'POST', token, body })
}

export function updateLead(token: string, id: string, body: LeadUpdateDto) {
    return apiFetch<LeadDto>(`${ENDPOINT}/${id}`, { method: 'PUT', token, body })
}

/**
 * Backend (`453aa43`) `enroll` ga `@RequestBody` qo'shdi — maydonlar endi
 * `reject`/`callLater` dagi kabi JSON tanada. So'rov parametri sifatida
 * yuborilsa backend 400 qaytaradi.
 */
export function enrollLead(token: string, id: string, version: number, groupId: string) {
    return apiFetch<LeadDto>(`${ENDPOINT}/enroll`, { method: 'POST', token, body: { id, groupId, leadVersion: version } })
}

export function rejectLead(token: string, id: string, version: number, body: LeadRejectDto) {
    return apiFetch<LeadDto>(`${ENDPOINT}/reject`, { method: 'POST', token, body: { id, leadVersion: version, ...body } })
}

export function callLaterLead(token: string, id: string, version: number, callAt: string) {
    return apiFetch<LeadDto>(`${ENDPOINT}/callLater`, { method: 'PATCH', token, body: { id, leadVersion: version, callAt } })
}

export function deleteLead(token: string, id: string) {
    return apiFetch<void>(`${ENDPOINT}/${id}`, { method: 'DELETE', token })
}

/**
 * "Bog'lanyapman" — xodim lid bilan gaplasha boshladi. Backend boshqalarga
 * jonli oqim orqali xabar beradi va 3 daqiqadan keyin o'zi tugatadi.
 *
 * Backend `contact(LeadContactingDto)` da `@RequestBody` yo'q — maydonlar
 * so'rov parametridan o'qiladi. Tanada ham yuboramiz: backend `@RequestBody`
 * qo'shsa ham shu chaqiruv ishlayveradi (enroll'dagi kabi buzilmaydi).
 */
export function startContactingLead(token: string, id: string, version: number) {
    const fields = { leadId: id, version }
    return apiFetch<void>(`${ENDPOINT}/contact`, { method: 'POST', token, params: fields, body: fields })
}

export function endContactingLead(token: string, id: string) {
    return apiFetch<void>(`${ENDPOINT}/endContacting/${id}`, { method: 'POST', token })
}
