import { useState } from 'react'
import { useT } from '@/shared/i18n'
import type { CourseDto } from '@/shared/types'
import { Select } from '@/shared/ui'
import type { HomeworkMeta } from '../../hooks/useHomeworkEditor'

/**
 * Kurs va daraja. Ombordan tanlab kelingan bo'lsa (yoki vazifa saqlangan bo'lsa) qayta
 * so'ralmaydi — "Kurs · Daraja" yozuvi turadi, "O'zgartirish" bosilsagina tanlash ochiladi.
 *
 * Saqlangan vazifada (`courseLocked`) kursni almashtirish umuman ko'rsatilmaydi — backend
 * vazifani boshqa kursga ko'chirmaydi. Daraja esa shu kurs ichida almashadi.
 */
export function PlaceField({ meta, courses, onChange, courseLocked = false }: {
    meta: HomeworkMeta
    courses: CourseDto[]
    onChange: (m: HomeworkMeta) => void
    courseLocked?: boolean
}) {
    const { t } = useT()
    const course = courses.find((c) => c.id === meta.courseId)
    const levels = course?.levels ?? []
    const level = levels.find((l) => l.id === meta.levelId)
    const [picking, setPicking] = useState(false)
    // Nomlar hali yuklanmagan yoki manzildagi id noto'g'ri bo'lsa — tanlash maydonlari.
    if (!picking && course && level) {
        return (
            <span className="inline-flex min-h-9.5 items-center gap-3 rounded-lg border border-border-base bg-surface-muted px-3 text-sm">
                <span className="truncate text-fg" aria-label={t('hw.meta.place')}>{course.name} · {level.name}</span>
                <button type="button" onClick={() => setPicking(true)} className="shrink-0 font-medium text-accent hover:underline">
                    {t('hw.meta.change')}
                </button>
            </span>
        )
    }
    return (
        <span className="flex flex-wrap gap-2">
            {courseLocked ? (
                <span className="inline-flex min-h-9.5 items-center text-sm text-fg" aria-label={t('hw.meta.course')}>{course?.name ?? '—'}</span>
            ) : (
                <Select aria-label={t('hw.meta.course')} value={meta.courseId} placeholder={t('hw.meta.course')} className="w-44"
                    options={courses.map((c) => ({ value: c.id, label: c.name }))}
                    // Kurs almashsa eski daraja boshqa kursniki bo'lib qoladi — tozalaymiz.
                    onChange={(e) => onChange({ ...meta, courseId: e.target.value, levelId: '' })} />
            )}
            <Select aria-label={t('hw.meta.level')} value={meta.levelId} className="w-44"
                placeholder={meta.courseId ? t('hw.meta.level') : t('hw.meta.courseFirst')}
                disabled={!meta.courseId} options={levels.map((l) => ({ value: l.id, label: l.name }))}
                onChange={(e) => onChange({ ...meta, levelId: e.target.value })} />
        </span>
    )
}
