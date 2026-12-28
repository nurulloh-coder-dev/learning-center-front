import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { AppShell, BackIcon, Button, ErrorBox } from '@/shared/ui'
import { ContentCard } from '../components/ContentCard'
import { ContentTypePicker } from '../components/ContentTypePicker'
import { HomeworkMetaPanel } from '../components/HomeworkMetaPanel'
import { useHomeworkEditorPage } from '../hooks/useHomeworkEditorPage'

/** Uy vazifasini yaratish va tahrirlash: yuqorida nomi, pastida bo'lim kartalari. */
export function HomeworkEditorPage() {
    const { t } = useT()
    const session = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()
    const { homeworkId } = useParams()
    const page = useHomeworkEditorPage(session.token, homeworkId)
    const { editor } = page
    const [confirmDelete, setConfirmDelete] = useState(false)

    const heading = page.isNew ? t('hw.new') : editor.meta.title || t('hw.title')

    return (
        <AppShell subtitle={t('hw.title')} onSignOut={signOut} token={session.token} theme={theme} toggleTheme={toggleTheme}>
            <div className="mx-auto max-w-4xl pb-24">
                <button type="button" onClick={() => navigate(page.backPath)}
                    className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-fg">
                    <BackIcon /> {t('hw.title')}
                </button>
                <h1 className="mb-4 font-display text-2xl font-semibold text-fg">{heading}</h1>

                {page.homework.error ? (
                    <ErrorBox>{errorMessage(page.homework.error)}</ErrorBox>
                ) : page.homework.isLoading ? (
                    <p className="text-sm text-fg-muted">{t('common.loading')}</p>
                ) : (
                    <div className="space-y-4">
                        <HomeworkMetaPanel meta={editor.meta} courses={page.courses} onChange={editor.setMeta}
                            footer={!page.isNew && (
                                <div className="mt-3 flex justify-end">
                                    <Button size="sm" variant="primary" onClick={page.saveMeta}
                                        disabled={!editor.metaDirty || !page.metaComplete || page.isSavingMeta}>
                                        {page.isSavingMeta ? t('common.saving') : t('common.save')}
                                    </Button>
                                </div>
                            )} />

                        {page.error && <ErrorBox>{errorMessage(page.error)}</ErrorBox>}

                        {editor.cards.length === 0 && <p className="text-sm text-fg-muted">{t('hw.content.none')}</p>}
                        {editor.cards.map((card, index) => (
                            <ContentCard key={card.draft.key} draft={card.draft} index={index} isNew={card.isNew}
                                dirty={card.dirty} errors={card.errors} open={editor.openKey === card.draft.key}
                                canSaveAlone={!page.isNew} isSaving={page.savingKey === card.draft.key}
                                onToggle={() => editor.setOpenKey(editor.openKey === card.draft.key ? null : card.draft.key)}
                                onChange={(d) => editor.updateDraft(card.draft.key, d)}
                                onSave={() => page.saveContent(card.draft.key)}
                                onDelete={() => page.deleteContent(card.draft.key)} />
                        ))}

                        <ContentTypePicker onPick={editor.addContent} />

                        {!page.isNew && (
                            <div className="flex flex-wrap items-center justify-end gap-2 pt-4">
                                {confirmDelete ? (
                                    <>
                                        <span className="text-sm text-danger-fg">{t('hw.deleteConfirm')}</span>
                                        <Button size="sm" variant="secondary" onClick={() => setConfirmDelete(false)}>{t('common.cancel')}</Button>
                                        <Button size="sm" variant="danger" disabled={page.isDeleting} onClick={page.deleteHomework}>{t('common.delete')}</Button>
                                    </>
                                ) : (
                                    <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(true)}>{t('hw.delete')}</Button>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {page.isNew && (
                <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border-base bg-surface-card/95 px-4 py-3 backdrop-blur">
                    <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-end gap-3">
                        <span className="text-sm text-fg-muted">
                            {!page.metaComplete ? t('hw.create.needMeta')
                                : editor.cards.length === 0 ? t('hw.create.needContent')
                                : page.errorCount > 0 ? t('hw.create.fixErrors', { count: page.errorCount })
                                : t('hw.create.ready')}
                        </span>
                        <Button variant="primary" disabled={!page.canCreate || page.isCreating} onClick={page.create}>
                            {page.isCreating ? t('common.saving') : t('hw.create.submit')}
                        </Button>
                    </div>
                </div>
            )}
        </AppShell>
    )
}
