import { useState, type FormEvent } from 'react'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { Button, ErrorBox, Field, Input, Modal } from '@/shared/ui'
import type { LessonStartWarning } from '../lib/lessonStartWarning'

interface StartLessonModalProps {
    groupName?: string
    isPending: boolean
    /** Taqiq emas — faqat o'qituvchi ko'rib, ongli boshlasin (`lessonStartWarnings`). */
    warnings?: LessonStartWarning[]
    error: unknown
    onSubmit: (topic: string) => void
    onClose: () => void
}

const WARNING_KEYS = {
    notLessonDay: 'teacher.warnNotLessonDay',
    alreadyToday: 'teacher.warnAlreadyToday',
} as const

export function StartLessonModal({ groupName, isPending, warnings = [], error, onSubmit, onClose }: StartLessonModalProps) {
    const { t } = useT()
    const [topic, setTopic] = useState('')

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        onSubmit(topic)
    }

    return (
        <Modal
            eyebrow={t('teacher.newLesson')}
            title={t('teacher.startLessonFor', { group: groupName ?? '' })}
            onClose={onClose}
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                {warnings.map((warning) => (
                    <p key={warning} role="status" className="rounded-lg bg-warning-soft px-3 py-2 text-sm font-medium text-warning-fg">
                        {t(WARNING_KEYS[warning])}
                    </p>
                ))}

                <Field label={t('teacher.lessonName')}>
                    <Input
                        value={topic}
                        onChange={(event) => setTopic(event.target.value)}
                        placeholder={t('teacher.lessonNamePlaceholder')}
                        autoFocus
                    />
                </Field>

                {error != null && <ErrorBox>{errorMessage(error)}</ErrorBox>}

                <div className="mt-1 flex justify-end gap-2.5">
                    <Button onClick={onClose}>{t('common.cancel')}</Button>
                    <Button type="submit" variant="primary" disabled={isPending}>
                        {isPending ? t('teacher.starting') : t('teacher.startLesson')}
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
