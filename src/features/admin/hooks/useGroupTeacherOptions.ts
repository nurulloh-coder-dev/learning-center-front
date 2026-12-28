import type { SelectOption } from '@/shared/ui'
import { withCurrentTeacher } from '../lib/teacherOptions'
import type { FormValues, ModalMode } from '../types'
import { isFreeTeacherQueryReady, useFreeTeacherOptions } from './useFreeTeacherOptions'

function asString(value: unknown): string | undefined {
    return typeof value === 'string' && value !== '' ? value : undefined
}

/**
 * `needsInput` — daraja yoki vaqt hali kiritilmagan, tanlagich yopiq;
 * `empty` — shu vaqtda bu kursdan bo'sh o'qituvchi yo'q.
 */
export type TeacherPickerState = 'needsInput' | 'loading' | 'empty' | 'ready'

/**
 * Guruh formasidagi o'qituvchi tanlagichi.
 *
 * O'qituvchi oxirida tanlanadi: avval daraja (undan kurs), kun turi va vaqt.
 * So'rov xato bersa — umumiy ro'yxat: forma bloklanmasin, noto'g'ri kurs
 * o'qituvchisini backend baribir qaytaradi.
 */
export function useGroupTeacherOptions(
    token: string,
    mode: ModalMode,
    values: FormValues,
    initialValues: FormValues,
    teacherOptions: SelectOption[]
): { options: SelectOption[]; state: TeacherPickerState } {
    const query = {
        dayType: asString(values.dayType),
        startTime: asString(values.startTime),
        endTime: asString(values.endTime),
        levelId: mode === 'create' ? asString(values.levelId) : undefined,
        groupId: mode === 'edit' ? asString(initialValues.id) : undefined,
    }
    const result = useFreeTeacherOptions(token, query)

    if (!isFreeTeacherQueryReady(query)) return { options: [], state: 'needsInput' }
    if (result.isPending) return { options: [], state: 'loading' }
    if (!result.isSuccess || !Array.isArray(result.data)) return { options: teacherOptions, state: 'ready' }

    const currentTeacherId = mode === 'edit' ? (asString(initialValues.teacherId) ?? '') : ''
    const options = withCurrentTeacher(result.data, currentTeacherId, teacherOptions)
    return { options, state: options.length === 0 ? 'empty' : 'ready' }
}
