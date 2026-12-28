import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import { compressImage } from '@/shared/lib'
import type { ContentDto, CreateHomeworkDto, HomeworkUpdateDto } from '@/shared/types'
import {
    createHomework,
    deleteContent,
    deleteHomework,
    fetchCourseOptions,
    fetchHomework,
    fetchHomeworkPage,
    updateHomework,
    upsertContent,
    type HomeworkFilter,
    uploadHomeworkAudio,
    uploadHomeworkImage,
} from '../api/homeworkApi'
import { rememberAudioUrl } from '../lib/audioUrls'
import { notifyHomeworkChanged } from '../lib/homeworkSync'

export function useHomeworkList(token: string, filter: HomeworkFilter, enabled = true) {
    return useQuery({
        queryKey: queryKeys.homeworkList({ ...filter }),
        queryFn: () => fetchHomeworkPage(token, filter),
        // Oldingi kursning ma'lumoti ko'rsatilmasin — daraja sonlari adashib qolardi.
        enabled,
    })
}

export function useHomework(token: string, id: string | undefined) {
    return useQuery({
        queryKey: queryKeys.homework(id ?? ''),
        queryFn: () => fetchHomework(token, id ?? ''),
        enabled: !!id,
        retry: false,
    })
}

/** Kurslar bo'limi bilan bir xil kalit va shakl (`CourseDto[]`) — kesh bo'linadi. */
export function useCourseOptions(token: string) {
    return useQuery({
        queryKey: queryKeys.courses(),
        queryFn: () => fetchCourseOptions(token),
        staleTime: 60_000,
    })
}

export function useHomeworkMutations(token: string) {
    const queryClient = useQueryClient()
    const invalidate = () => {
        notifyHomeworkChanged()
        return queryClient.invalidateQueries({ queryKey: ['homework'] })
    }

    const create = useMutation({
        mutationFn: (body: CreateHomeworkDto) => createHomework(token, body),
        onSuccess: invalidate,
    })
    const updateMeta = useMutation({
        mutationFn: ({ id, body }: { id: string; body: HomeworkUpdateDto }) => updateHomework(token, id, body),
        onSuccess: invalidate,
    })
    const saveContent = useMutation({
        // `key` — qaysi karta saqlanayotganini ko'rsatish uchun; so'rovga tushmaydi.
        mutationFn: ({ id, content }: { id: string; content: ContentDto; key?: string }) => upsertContent(token, id, content),
        onSuccess: invalidate,
    })
    const removeContent = useMutation({
        mutationFn: ({ id, contentId }: { id: string; contentId: string }) => deleteContent(token, id, contentId),
        onSuccess: invalidate,
    })
    const remove = useMutation({
        mutationFn: (id: string) => deleteHomework(token, id),
        onSuccess: invalidate,
    })

    return { create, updateMeta, saveContent, removeContent, remove }
}

/**
 * Vazifa uchun rasm va audio yuklash. Rasm avval kichraytiriladi (backend 2 MB dan kattasini
 * rad etadi). Xato bo'lsa umumiy qizil xabar chiqadi (`queryClient` dagi MutationCache).
 */
export function useMediaUpload(token: string) {
    const image = useMutation({
        mutationFn: async (file: File) => uploadHomeworkImage(token, await compressImage(file)),
    })
    const audio = useMutation({
        mutationFn: (file: File) => uploadHomeworkAudio(token, file),
        onSuccess: (dto) => dto && rememberAudioUrl(dto.key, dto.url),
    })
    return { image, audio }
}
