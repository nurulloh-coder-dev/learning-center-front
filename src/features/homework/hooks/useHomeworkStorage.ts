import { useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { onHomeworkChanged } from '../lib/homeworkSync'
import { useHomeworkList, useCourseOptions } from './useHomework'

/** Bitta kurs vazifalari shu sondan oshmaydi deb olamiz — darajalar bo'yicha sanash uchun bitta so'rov. */
const COURSE_PAGE_SIZE = 200

export type StorageStep = 'course' | 'level' | 'list'

/**
 * Vazifalar ombori: kurs → daraja → vazifalar. Tanlov manzilda (`?course&level`).
 * Tanlov bittagina bo'lsa (bitta kurs yoki bitta daraja), o'sha qadam ko'rsatilmaydi.
 *
 * Kursning hamma vazifasi bitta so'rov bilan olinadi: daraja kartalaridagi son va
 * ro'yxat shundan hisoblanadi, har daraja uchun alohida so'rov ketmaydi.
 */
export function useHomeworkStorage(token: string) {
    const [params, setParams] = useSearchParams()
    const [search, setSearch] = useState('')
    const queryClient = useQueryClient()
    // Studiya boshqa oynada saqlasa — ro'yxat va daraja sonlari yangilansin.
    useEffect(() => onHomeworkChanged(() => queryClient.invalidateQueries({ queryKey: ['homework'] })), [queryClient])
    const coursesQuery = useCourseOptions(token)
    const courses = useMemo(() => coursesQuery.data ?? [], [coursesQuery.data])

    const courseId = params.get('course') ?? (courses.length === 1 ? courses[0].id : '')
    const course = courses.find((c) => c.id === courseId)
    const levels = course?.levels ?? []
    const levelId = params.get('level') ?? (levels.length === 1 ? levels[0].id : '')
    const level = levels.find((l) => l.id === levelId)

    const homeworkQuery = useHomeworkList(token, { courseId: course?.id, page: 0, size: COURSE_PAGE_SIZE }, !!course)
    const homework = useMemo(() => homeworkQuery.data?.content ?? [], [homeworkQuery.data])

    const countByLevel = useMemo(() => {
        const counts = new Map<string, number>()
        for (const hw of homework) counts.set(hw.levelId, (counts.get(hw.levelId) ?? 0) + 1)
        return counts
    }, [homework])

    const query = search.trim().toLowerCase()
    const items = level
        ? homework.filter((hw) => hw.levelId === level.id && (!query || hw.title.toLowerCase().includes(query)))
        : []

    const step: StorageStep = !course ? 'course' : !level ? 'level' : 'list'

    return {
        step,
        courses,
        course,
        levels,
        level,
        items,
        search,
        setSearch,
        countByLevel,
        hasManyCourses: courses.length > 1,
        hasManyLevels: levels.length > 1,
        isLoading: coursesQuery.isLoading || (!!course && homeworkQuery.isLoading),
        error: coursesQuery.error ?? homeworkQuery.error ?? null,
        pickCourse: (id: string) => setParams({ course: id }),
        pickLevel: (id: string) => {
            setSearch('')
            setParams({ course: courseId, level: id })
        },
        toCourses: () => setParams({}),
        toLevels: () => setParams({ course: courseId }),
    }
}
