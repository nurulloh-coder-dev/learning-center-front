import { useMemo } from 'react'
import type { SelectOption } from '@/shared/ui'
import type { FormField, FormValues, ModalMode } from '../types'
import { toLevelOptions } from '../lib/levelOptions'
import { useCourseOptions } from './useCourseOptions'
import { useGroupLevelNames } from './useGroupLevelNames'
import { useGroupTeacherOptions } from './useGroupTeacherOptions'

interface Params {
    token: string
    mode: ModalMode
    fields: FormField[]
    values: FormValues
    initialValues: FormValues
    teacherOptions: SelectOption[]
    groupOptions: SelectOption[]
    branchOptions: SelectOption[]
}

/**
 * Formadagi tanlagichlar uchun variantlar: `optionsSource` → tayyor ro'yxat.
 * Yangi manba qo'shish shu yerda bir qator.
 */
export function useFormFieldOptions({
    token,
    mode,
    fields,
    values,
    initialValues,
    teacherOptions,
    groupOptions,
    branchOptions,
}: Params) {
    const freeTeachers = useGroupTeacherOptions(token, mode, values, initialValues, teacherOptions)

    // Darajalar faqat ular kerak bo'lgan formada so'raladi.
    const needsLevels = fields.some((field) => field.optionsSource === 'levels')
    const levelNames = useGroupLevelNames(token, needsLevels)
    const levels = useMemo(() => toLevelOptions(levelNames.data ?? []), [levelNames.data])

    const needsCourses = fields.some((field) => field.optionsSource === 'courses')
    const courseList = useCourseOptions(token, needsCourses)
    const courses = useMemo(
        () => (courseList.data ?? []).map((course) => ({ value: course.id, label: course.name })),
        [courseList.data]
    )

    const options: Record<NonNullable<FormField['optionsSource']>, SelectOption[]> = {
        teachers: teacherOptions,
        groups: groupOptions,
        branches: branchOptions,
        freeTeachers: freeTeachers.options,
        levels,
        courses,
    }

    /*
     * Filial bitta bo'lsa tanlashga narsa yo'q: tanlagich o'sha filial nomi
     * bilan qulflangan holda ko'rinadi (administrator qaysi filialga
     * yozayotganini ko'rsin). Qiymat `values` state'iga yozilmaydi, faqat
     * yuborishda qo'yiladi — aks holda variantlar hali yuklanayotganda
     * noto'g'ri qiymat "muzlab" qolishi mumkin edi.
     */
    const soleBranchId = branchOptions.length === 1 ? branchOptions[0].value : undefined

    return { options, soleBranchId, teacherState: freeTeachers.state }
}
