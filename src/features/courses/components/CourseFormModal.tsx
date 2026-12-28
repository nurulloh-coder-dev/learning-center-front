import { useState, type FormEvent } from 'react'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { Button, ErrorBox, Field, Input, Modal } from '@/shared/ui'

interface CourseFormModalProps {
    mode: 'create' | 'edit'
    initialName?: string
    isSaving: boolean
    error: unknown
    onSubmit: (name: string) => void
    onClose: () => void
}

/** Kursda hozircha bitta maydon — nomi. Darajalar kurs sahifasida qo'shiladi. */
export function CourseFormModal({ mode, initialName = '', isSaving, error, onSubmit, onClose }: CourseFormModalProps) {
    const { t } = useT()
    const [name, setName] = useState(initialName)
    const trimmed = name.trim()

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (trimmed) onSubmit(trimmed)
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
