import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useT } from '@/shared/i18n'
import { BackIcon, Button, Input } from '@/shared/ui'
import type { useHomeworkEditorPage } from '../../hooks/useHomeworkEditorPage'
import { PlaceField } from './PlaceField'

type Page = ReturnType<typeof useHomeworkEditorPage>

/**
 * Studiyaning yuqori qatori: omborga qaytish, vazifa nomi, kurs · daraja va saqlash.
 * Yangi vazifa — bitta "Yaratish" (backend bo'limsiz vazifani qabul qilmaydi);
 * mavjudida nom/kurs alohida saqlanadi, bo'limlar — o'z tugmasi bilan.
 */
export function StudioHeader({ page }: { page: Page }) {
    const { t } = useT()
    const navigate = useNavigate()
    const { editor } = page
    const [confirmDelete, setConfirmDelete] = useState(false)

    const status = !page.metaComplete ? t('hw.create.needMeta')
        : editor.cards.length === 0 ? t('hw.create.needContent')
        : page.errorCount > 0 ? t('hw.create.fixErrors', { count: page.errorCount })
        : t('hw.create.ready')

    return (
        <header className="flex flex-wrap items-center gap-3 border-b border-border-base bg-surface-card px-4 py-2.5">
            <button type="button" onClick={() => navigate(page.backPath)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-fg">
                <BackIcon /> {t('hw.studio.back')}
            </button>
            <span className="h-6 w-px bg-border-base max-sm:hidden" />
            <Input aria-label={t('hw.meta.title')} title={t('hw.meta.titleHint')} placeholder={`${t('hw.meta.title')}: 5.5`}
                value={editor.meta.title} className="w-36 font-semibold"
                onChange={(e) => editor.setMeta({ ...editor.meta, title: e.target.value })} />
            <PlaceField meta={editor.meta} courses={page.courses} onChange={editor.setMeta} courseLocked={!page.isNew} />

            <div className="ml-auto flex flex-wrap items-center gap-2">
                {page.isNew ? (
                    <>
                        <span className="text-sm text-fg-muted">{status}</span>
                        <Button size="sm" variant="primary" disabled={!page.canCreate || page.isCreating} onClick={page.create}>
                            {page.isCreating ? t('common.saving') : t('hw.create.submit')}
                        </Button>
                    </>
                ) : confirmDelete ? (
                    <>
                        <span className="text-sm text-danger-fg">{t('hw.deleteConfirm')}</span>
                        <Button size="sm" variant="secondary" onClick={() => setConfirmDelete(false)}>{t('common.cancel')}</Button>
                        <Button size="sm" variant="danger" disabled={page.isDeleting} onClick={page.deleteHomework}>{t('common.delete')}</Button>
                    </>
                ) : (
                    <>
                        {editor.metaDirty && (
                            <Button size="sm" variant="primary" disabled={!page.metaComplete || page.isSavingMeta} onClick={page.saveMeta}>
                                {page.isSavingMeta ? t('common.saving') : t('common.save')}
                            </Button>
                        )}
                        <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(true)}>{t('hw.delete')}</Button>
                    </>
                )}
            </div>
        </header>
    )
}
