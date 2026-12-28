import type { EntityFormConfig, FormField } from '../types'

export function toIdList(value: unknown): string[] {
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string' && item !== '') : []
}

/** O'qituvchi formasi — `TeacherCreateDto` / `TeacherUpdateDto` (kurslar bilan). */
export const TEACHER_FORM: EntityFormConfig = {
    createHintKey: 'admin.initialPasswordHint',
    lookupByPhone: true,
    fields: (mode) => {
        const base: FormField[] = [
            { key: 'fullName', labelKey: 'field.fullName', type: 'text', required: true },
            { key: 'phone', labelKey: 'field.phone', type: 'tel', required: true },
            { key: 'birthDate', labelKey: 'field.birthDate', type: 'date' },
        ]
        if (mode === 'create') {
            base.push({ key: 'branchId', labelKey: 'field.branch', type: 'select', optionsSource: 'branches', required: true })
        }
        // Guruh yaratishda o'qituvchilar shu kurslar bo'yicha saralanadi.
        base.push({ key: 'courseIds', labelKey: 'field.courses', type: 'multiselect', optionsSource: 'courses' })
        return base
    },
    getInitialValues(row) {
        const user = row?.userDto ?? {}
        const courses: { id: string }[] = Array.isArray(row?.courses) ? row.courses : []
        return {
            fullName: user.fullName ?? '',
            phone: user.phone ?? '',
            birthDate: user.birthDate ?? '',
            courseIds: courses.map((course) => course.id),
        }
    },
    buildCreatePayload(values) {
        return {
            user: {
                fullName: values.fullName,
                phone: values.phone,
                birthDate: values.birthDate,
                role: 'TEACHER',
                branchId: values.branchId,
            },
            courseIds: toIdList(values.courseIds),
        }
    },
    buildUpdatePayload(values) {
        return {
            user: {
                fullName: values.fullName,
                phone: values.phone,
                birthDate: values.birthDate,
            },
            // Ro'yxat har doim yuboriladi: backend uni to'liq almashtiradi.
            courseIds: toIdList(values.courseIds),
        }
    },
}
