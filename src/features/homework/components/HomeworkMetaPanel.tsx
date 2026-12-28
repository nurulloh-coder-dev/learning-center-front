import type { ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import type { CourseDto } from '@/shared/types'
import { Field, Input, Panel, Select } from '@/shared/ui'
import type { HomeworkMeta } from '../hooks/useHomeworkEditor'

/** Vazifaning nomi, kursi va darajasi. Daraja ro'yxati tanlangan kursdan olinadi. */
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
    const levels = courses.find((c) => c.id === meta.courseId)?.levels ?? []

    return (
        <Panel className="p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
                <Field label={t('hw.meta.title')}>
                    <Input value={meta.title} placeholder="5.5" onChange={(e) => onChange({ ...meta, title: e.target.value })} />
                </Field>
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
            </div>
            <p className="mt-3 text-xs text-fg-muted">{t('hw.meta.titleHint')}</p>
            {footer}
        </Panel>
    )
}
