import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/shared/api'
import type { CourseWriteDto } from '@/shared/types'
import { createCourse, deleteCourse, fetchCourse, fetchCourses, updateCourse } from '../api/coursesApi'

export function useCourses(token: string) {
    return useQuery({
        queryKey: queryKeys.courses(),
        queryFn: () => fetchCourses(token),
        staleTime: 30_000,
    })
}

export function useCourse(token: string, id: string) {
    return useQuery({
        queryKey: queryKeys.course(id),
        queryFn: () => fetchCourse(token, id),
        retry: false,
    })
}

export function useCourseMutations(token: string) {
    const queryClient = useQueryClient()

    // Ro'yxat ham, ochiq kurs ham bitta `['course']` prefiksi ostida.
    const invalidate = () => queryClient.invalidateQueries({ queryKey: ['course'] })

    const create = useMutation({
        mutationFn: (body: CourseWriteDto) => createCourse(token, body),
        onSuccess: invalidate,
    })

    const update = useMutation({
        mutationFn: ({ id, body }: { id: string; body: CourseWriteDto }) => updateCourse(token, id, body),
        onSuccess: invalidate,
    })

    const remove = useMutation({
        mutationFn: (id: string) => deleteCourse(token, id),
        onSuccess: invalidate,
    })

    return { create, update, remove }
}
