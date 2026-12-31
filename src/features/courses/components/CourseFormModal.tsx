import { useState, type FormEvent } from 'react'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import type { CourseLanguage } from '@/shared/types'
import { Button, ErrorBox, Field, Input, Modal, Select } from '@/shared/ui'
import { COURSE_LANGUAGES } from '../lib/courseLanguages'

interface CourseFormModalProps {
    mode: 'create' | 'edit'
    initialName?: string
    initialLanguage?: CourseLanguage | null
    isSaving: boolean
    error: unknown
    onSubmit: (name: string, language: CourseLanguage | null) => void
    onClose: () => void
}

/**
 * Kurs: nomi va o'rgatadigan tili. Til bo'sh — til kursi emas (Matematika…): bunday kursda
 * lug'at bo'limi bo'lmaydi. Darajalar kurs sahifasida qo'shiladi.
 */
export function CourseFormModal({ mode, initialName = '', initialLanguage = null, isSaving, error, onSubmit, onClose }: CourseFormModalProps) {
    const { t } = useT()
    const [name, setName] = useState(initialName)
    const [language, setLanguage] = useState<CourseLanguage | ''>(initialLanguage ?? '')
    const trimmed = name.trim()

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (trimmed) onSubmit(trimmed, language || null)
    }

    return (
        <Modal title={mode === 'create' ? t('course.newTitle') : t('course.editTitle')} onClose={onClose}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <Field label={t('course.name')}>
                    <Input
                        autoFocus
                        placeholder={t('course.namePlaceholder')}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />
                </Field>

                <Field label={t('course.language')}>
                    <Select
                        aria-label={t('course.language')}
                        value={language}
                        onChange={(event) => setLanguage(event.target.value as CourseLanguage | '')}
                        options={[
                            { value: '', label: t('course.languageNone') },
                            ...COURSE_LANGUAGES.map((code) => ({ value: code, label: t(`course.lang.${code}`) })),
                        ]}
                    />
                </Field>

                {error != null && <ErrorBox>{errorMessage(error)}</ErrorBox>}

                <div className="mt-1 flex justify-end gap-2.5">
                    <Button onClick={onClose}>{t('common.cancel')}</Button>
                    <Button type="submit" variant="primary" disabled={isSaving || !trimmed}>
                        {isSaving ? t('common.saving') : t('common.save')}
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
