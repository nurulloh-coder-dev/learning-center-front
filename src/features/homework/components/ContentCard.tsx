import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Badge, Button, ChevronDownIcon, IconButton, TrashIcon } from '@/shared/ui'
import { draftCounts, type ContentDraft, type DraftError } from '../lib/contentDraft'
import { CONTENT_STYLE } from './contentTypeStyle'
import { GapEditor } from './GapEditor'
import { McEditor } from './McEditor'
import { VocabEditor } from './VocabEditor'

interface ContentCardProps {
    draft: ContentDraft
    index: number
    open: boolean
    isNew: boolean
    dirty: boolean
    errors: DraftError[]
    /** Mavjud vazifada har bo'lim alohida saqlanadi; yangisida — hammasi birga. */
    canSaveAlone: boolean
    isSaving?: boolean
    onToggle: () => void
    onChange: (d: ContentDraft) => void
    onSave?: () => void
    onDelete: () => void
}

export function ContentCard(props: ContentCardProps) {
    const { draft, index, open, isNew, dirty, errors, canSaveAlone, isSaving, onToggle, onChange, onSave, onDelete } = props
    const { t } = useT()
    const [confirming, setConfirming] = useState(false)
    const style = CONTENT_STYLE[draft.type]
    const counts = draftCounts(draft)
    const title = t(`hw.type.${draft.type}`)
    const summary =
        draft.type === 'VOCAB_PACK'
            ? t('hw.summary.words', { count: counts.pages, questions: counts.questions })
            : t('hw.summary.pages', { count: counts.pages, questions: counts.questions })

    return (
        <article className={cn('rounded-card border bg-surface-card shadow-xs', open ? 'border-accent/60' : 'border-border-base')}>
            <header className="flex items-center gap-3 p-3 sm:p-4">
                <button type="button" onClick={onToggle} aria-expanded={open}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left">
                    <span className={cn('grid size-10 shrink-0 place-items-center rounded-lg font-mono text-sm font-bold', style.tile)}>
                        {style.mark}
                    </span>
                    <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-fg">{index + 1}. {title}</span>
                            {isNew ? <Badge tone="accent">{t('hw.badge.new')}</Badge> : dirty && <Badge tone="warning">{t('hw.badge.unsaved')}</Badge>}
                            {errors.length > 0 && <Badge tone="danger">{t('hw.badge.errors', { count: errors.length })}</Badge>}
                        </span>
                        <span className="mt-0.5 block text-xs text-fg-muted">{summary}</span>
                    </span>
                    <span className={cn('ml-auto text-fg-faint transition-transform', open && 'rotate-180')}>
                        <ChevronDownIcon />
                    </span>
                </button>
                <IconButton label={t('hw.content.delete', { name: title })} tone="danger" onClick={() => setConfirming(true)}>
                    <TrashIcon />
                </IconButton>
            </header>

            {confirming && (
                <div role="alert" className="mx-3 mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger-fg sm:mx-4">
                    <span>{isNew ? t('hw.content.confirmDraft') : t('hw.content.confirmDelete')}</span>
                    <span className="flex gap-2">
                        <Button size="sm" variant="secondary" onClick={() => setConfirming(false)}>{t('common.cancel')}</Button>
                        <Button size="sm" variant="danger" onClick={() => { setConfirming(false); onDelete() }}>{t('common.delete')}</Button>
                    </span>
                </div>
            )}

            {open && (
                <div className="border-t border-border-base p-3 sm:p-4">
                    {draft.type === 'VOCAB_PACK' && <VocabEditor draft={draft} errors={errors} onChange={onChange} />}
                    {draft.type === 'MULTIPLE_CHOICE' && <McEditor draft={draft} errors={errors} onChange={onChange} />}
                    {draft.type === 'GAP_FILLING' && <GapEditor draft={draft} errors={errors} onChange={onChange} />}

                    {canSaveAlone && (
                        <footer className="mt-4 flex flex-wrap items-center justify-end gap-3 border-t border-border-base pt-3">
                            {errors.length > 0 && <span className="text-sm text-danger-fg">{t('hw.content.fixFirst')}</span>}
                            {!dirty && !isNew && <span className="text-sm text-fg-muted">{t('hw.content.saved')}</span>}
                            <Button variant="primary" size="sm" disabled={!dirty || errors.length > 0 || isSaving} onClick={onSave}>
                                {isSaving ? t('common.saving') : t('hw.content.save')}
                            </Button>
                        </footer>
                    )}
                </div>
            )}
        </article>
    )
}
