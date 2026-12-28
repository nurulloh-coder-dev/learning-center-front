import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Badge, Button } from '@/shared/ui'
import type { EditorCard } from '../../hooks/useHomeworkEditor'
import { draftCounts, type ContentDraft } from '../../lib/contentDraft'
import { CONTENT_STYLE } from '../contentTypeStyle'
import { GapEditor } from '../GapEditor'
import { McEditor } from '../McEditor'
import { VocabEditor } from '../VocabEditor'

/** O'ng tomon: bitta bo'limning sarlavhasi (holat, saqlash, o'chirish) va tahrirlagichi. */
export function StudioSection({ card, canSaveAlone, isSaving, onChange, onSave, onDelete, onActive, onAdded }: {
    card: EditorCard
    /** Mavjud vazifada har bo'lim alohida saqlanadi; yangisida — hammasi "Yaratish" bilan. */
    canSaveAlone: boolean
    isSaving: boolean
    onChange: (d: ContentDraft) => void
    onSave: () => void
    onDelete: () => void
    onActive: (key: string) => void
    onAdded: (key: string) => void
}) {
    const { t } = useT()
    const [confirming, setConfirming] = useState(false)
    const { draft, errors, isNew, dirty } = card
    const style = CONTENT_STYLE[draft.type]
    const counts = draftCounts(draft)
    const editor = { errors, onActive, onAdded }

    return (
        <div className="mx-auto max-w-3xl p-4 pb-[50vh] sm:p-6 sm:pb-[50vh]">
            <header className="sticky top-0 z-10 -mx-4 mb-4 flex flex-wrap items-center gap-3 border-b border-border-base bg-surface/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
                <span className={cn('grid size-9 place-items-center rounded-lg font-mono text-sm font-bold', style.tile)}>{style.mark}</span>
                <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 font-semibold text-fg">
                        {t(`hw.type.${draft.type}`)}
                        {isNew ? <Badge tone="accent">{t('hw.badge.new')}</Badge> : dirty && <Badge tone="warning">{t('hw.badge.unsaved')}</Badge>}
                        {errors.length > 0 && <Badge tone="danger">{t('hw.badge.errors', { count: errors.length })}</Badge>}
                    </span>
                    <span className="block text-xs text-fg-muted">
                        {draft.type === 'VOCAB_PACK'
                            ? t('hw.summary.words', { count: counts.pages, questions: counts.questions })
                            : t('hw.summary.pages', { count: counts.pages, questions: counts.questions })}
                    </span>
                </span>
                <span className="ml-auto flex flex-wrap items-center gap-2">
                    {confirming ? (
                        <>
                            <span className="text-sm text-danger-fg">{isNew ? t('hw.content.confirmDraft') : t('hw.content.confirmDelete')}</span>
                            <Button size="sm" variant="secondary" onClick={() => setConfirming(false)}>{t('common.cancel')}</Button>
                            <Button size="sm" variant="danger" onClick={() => { setConfirming(false); onDelete() }}>{t('common.delete')}</Button>
                        </>
                    ) : (
                        <>
                            <Button size="sm" variant="ghost" onClick={() => setConfirming(true)}>{t('hw.content.delete', { name: t(`hw.type.${draft.type}`) })}</Button>
                            {canSaveAlone && (
                                <Button size="sm" variant="primary" disabled={!dirty || errors.length > 0 || isSaving} onClick={onSave}>
                                    {isSaving ? t('common.saving') : !dirty ? t('hw.content.saved') : t('hw.content.save')}
                                </Button>
                            )}
                        </>
                    )}
                </span>
            </header>

            {draft.type === 'VOCAB_PACK' && <VocabEditor draft={draft} onChange={onChange} {...editor} />}
            {draft.type === 'MULTIPLE_CHOICE' && <McEditor draft={draft} onChange={onChange} {...editor} />}
            {draft.type === 'GAP_FILLING' && <GapEditor draft={draft} onChange={onChange} {...editor} />}
        </div>
    )
}
