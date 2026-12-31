import type { CourseLanguage, GroupLevelDto } from '@/shared/types'
import { db, json, nextId, noContent } from './state'

/** Kurs kartasi: kurs va uning darajalari nomlari, tartib bilan (backend `CourseDto`). */
function courseDto(course: { id: string; name: string; language: CourseLanguage | null }) {
    const levels = db.groupLevels
        .filter((gl) => gl.courseId === course.id)
        .sort((a, b) => a.orderNumber - b.orderNumber)
        .map((gl) => ({ id: gl.id, name: gl.name }))
    return { ...course, levels }
}

export function handleGroupLevels(
    path: string,
    method: string,
    url: URL,
    body: Record<string, unknown>
): Response | null {
    if (path === '/course' && method === 'GET') {
        return json({ content: db.courses.map(courseDto), totalPages: 1, totalElements: db.courses.length })
    }
    if (path === '/course' && method === 'POST') {
        const course = { id: nextId('crs'), name: String(body.name ?? '').trim(), language: (body.language as CourseLanguage | null) ?? null }
        db.courses = [...db.courses, course]
        return json(courseDto(course))
    }
    if (path.startsWith('/course/')) {
        const id = path.slice('/course/'.length)
        const course = db.courses.find((item) => item.id === id)
        if (!course) return json({ message: 'Kurs topilmadi.' }, 404)
        if (method === 'GET') return json(courseDto(course))
        if (method === 'PUT') {
            const next = { ...course, name: String(body.name ?? course.name), language: (body.language as CourseLanguage | null) ?? null }
            db.courses = db.courses.map((item) => (item.id === id ? next : item))
            return json(courseDto(next))
        }
        if (method === 'DELETE') {
            // Backend kabi: darajasi bor kurs o'chirilmaydi.
            if (db.groupLevels.some((gl) => gl.courseId === id)) {
                return json({ message: "Bu kursda hali darajalar bor. Avval ularni o'chiring." }, 409)
            }
            db.courses = db.courses.filter((item) => item.id !== id)
            return noContent()
        }
    }
    if (path === '/group-level/names' && method === 'GET') {
        return json(
            db.groupLevels.map((gl) => ({
                id: gl.id,
                name: gl.name,
                courseId: gl.courseId,
                courseName: db.courses.find((course) => course.id === gl.courseId)?.name ?? null,
            }))
        )
    }
    if (path === '/group-level' && method === 'GET') {
        const courseId = url.searchParams.get('courseId')
        return json(courseId ? db.groupLevels.filter((gl) => gl.courseId === courseId) : db.groupLevels)
    }
    if (path === '/group-level' && method === 'POST') {
        const level: GroupLevelDto = {
            id: nextId('lvl'),
            name: String(body.name ?? ''),
            lessonCount: Number(body.lessonCount ?? 0),
            orderNumber: Number(body.orderNumber ?? db.groupLevels.length + 1),
            courseId: String(body.courseId ?? ''),
            durationInMonths: Number(body.durationInMonths ?? 0),
            monthlyFee: Number(body.monthlyFee ?? 0),
        }
        db.groupLevels = [...db.groupLevels, level]
        return json(level)
    }
    if (path === '/group-level' && method === 'PUT') {
        // Tartibni yangilash: { levels: [{ id, orderNumber }] }
        const levels = body.levels as Array<{ id: string; orderNumber: number }> | undefined
        if (Array.isArray(levels)) {
            const orderMap = new Map(levels.map((item) => [item.id, item.orderNumber]))
            db.groupLevels = db.groupLevels
                .map((gl) => (orderMap.has(gl.id) ? { ...gl, orderNumber: orderMap.get(gl.id)! } : gl))
                .sort((a, b) => a.orderNumber - b.orderNumber)
        }
        return json(db.groupLevels)
    }
    if (path.startsWith('/group-level/') && method === 'PUT') {
        const id = path.slice('/group-level/'.length)
        db.groupLevels = db.groupLevels.map((gl) => {
            if (gl.id !== id) return gl
            return {
                ...gl,
                ...(body.name !== undefined ? { name: String(body.name) } : {}),
                ...(body.lessonCount !== undefined ? { lessonCount: Number(body.lessonCount) } : {}),
                ...(body.durationInMonths !== undefined ? { durationInMonths: Number(body.durationInMonths) } : {}),
                ...(body.monthlyFee !== undefined ? { monthlyFee: Number(body.monthlyFee) } : {}),
            }
        })
        const updated = db.groupLevels.find((gl) => gl.id === id)
        return updated ? json(updated) : json({ message: 'Group level not found' }, 404)
    }
    if (path.startsWith('/group-level/') && method === 'DELETE') {
        const id = path.slice('/group-level/'.length)
        db.groupLevels = db.groupLevels.filter((gl) => gl.id !== id)
        return noContent()
    }
    return null
}
