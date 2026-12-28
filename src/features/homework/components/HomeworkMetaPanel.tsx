import { useState, type ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import type { CourseDto } from '@/shared/types'
import { Field, Input, Panel, Select } from '@/shared/ui'
import type { HomeworkMeta } from '../hooks/useHomeworkEditor'

/**
 * Vazifaning nomi, kursi va darajasi. Kurs va daraja ombordan tanlab kelingan bo'lsa
 * (yoki vazifa allaqachon saqlangan bo'lsa) qayta so'ralmaydi — faqat yozib ko'rsatiladi,
 * "O'zgartirish" bosilsagina tanlash maydonlari ochiladi.
 */
export function HomeworkMetaPanel({
    meta,
    courses,
    onChange,
    footer,
}: {
    meta: HomeworkMeta
    courses: CourseDto[]
    onChange: (m: HomeworkMeta) => void
    footer?: ReactNode
}) {
    const { t } = useT()
    const course = courses.find((c) => c.id === meta.courseId)
    const levels = course?.levels ?? []
    const level = levels.find((l) => l.id === meta.levelId)
    const [picking, setPicking] = useState(false)
    // Nomlar hali yuklanmagan yoki manzildagi id noto'g'ri bo'lsa — tanlash maydonlari.
    const fixed = !picking && !!course && !!level

    return (
        <Panel className="p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
                <Field label={t('hw.meta.title')}>
                    <Input value={meta.title} placeholder="5.5" onChange={(e) => onChange({ ...meta, title: e.target.value })} />
                </Field>
                {fixed ? (
                    <div className="sm:col-span-2">
                        <p className="mb-1.5 text-sm font-medium text-fg">{t('hw.meta.place')}</p>
                        <div className="flex min-h-9.5 max-sm:min-h-11 items-center justify-between gap-3 rounded-lg border border-border-base bg-surface-muted px-3">
                            <span className="truncate text-sm text-fg">{course.name} · {level.name}</span>
                            <button type="button" onClick={() => setPicking(true)}
                                className="shrink-0 text-sm font-medium text-accent hover:underline">{t('hw.meta.change')}</button>
                        </div>
                    </div>
                ) : (
                    <>
                        <Field label={t('hw.meta.course')}>
                            <Select value={meta.courseId} placeholder={t('hw.meta.pick')}
                                options={courses.map((c) => ({ value: c.id, label: c.name }))}
                                // Kurs almashsa eski daraja boshqa kursniki bo'lib qoladi — tozalaymiz.
                                onChange={(e) => onChange({ ...meta, courseId: e.target.value, levelId: '' })} />
                        </Field>
                        <Field label={t('hw.meta.level')}>
                            <Select value={meta.levelId} placeholder={meta.courseId ? t('hw.meta.pick') : t('hw.meta.courseFirst')}
                                disabled={!meta.courseId} options={levels.map((l) => ({ value: l.id, label: l.name }))}
                                onChange={(e) => onChange({ ...meta, levelId: e.target.value })} />
                        </Field>
                    </>
                )}
            </div>
            <p className="mt-3 text-xs text-fg-muted">{t('hw.meta.titleHint')}</p>
            {footer}
        </Panel>
    )
}
