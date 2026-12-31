import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSession } from '@/app/providers/useAuth'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { ErrorBox } from '@/shared/ui'
import { SectionTabs } from '../components/studio/SectionTabs'
import { StudioHeader } from '../components/studio/StudioHeader'
import { StudioPreview } from '../components/studio/StudioPreview'
import { StudioSection } from '../components/studio/StudioSection'
import { StudioTypeChooser } from '../components/studio/StudioTypeChooser'
import { useActiveBlock } from '../hooks/useActiveBlock'
import { useHomeworkEditorPage } from '../hooks/useHomeworkEditorPage'
import { blockKeys } from '../lib/previewView'

/**
 * Vazifa studiyasi — butun ekran, ombordan yangi oynada (tab) ochiladi. Avval bo'lim
 * turi tanlanadi; keyin ekran ikkiga bo'linadi: chapda o'quvchi ko'radigan sahifa,
 * o'ngda uni to'ldirish. O'ngda qaysi savolda bo'lsangiz, chapda o'sha sahifa.
 */
export function HomeworkEditorPage() {
    const { t } = useT()
    const session = useSession()
    const { homeworkId } = useParams()
    const page = useHomeworkEditorPage(session.token, homeworkId)
    const { editor } = page
    const [choosing, setChoosing] = useState(false)
    const section = editor.cards.find((c) => c.draft.key === editor.openKey) ?? editor.cards[0]
    const { setContainer, active, activate, reveal } = useActiveBlock(section ? blockKeys(section.draft) : [])
    const showChooser = choosing || !section

    return (
        <div className="flex h-dvh flex-col bg-surface">
            <StudioHeader page={page} />
            {page.error && <div className="px-4 pt-3"><ErrorBox>{errorMessage(page.error)}</ErrorBox></div>}

            {page.homework.error ? (
                <div className="p-6"><ErrorBox>{errorMessage(page.homework.error)}</ErrorBox></div>
            ) : page.homework.isLoading ? (
                <p className="p-6 text-sm text-fg-muted">{t('common.loading')}</p>
            ) : (
                <>
                    <SectionTabs cards={editor.cards} activeKey={section?.draft.key ?? null} choosing={showChooser}
                        onSelect={(key) => { setChoosing(false); editor.setOpenKey(key) }}
                        onAdd={() => setChoosing(true)} />
                    {showChooser ? (
                        <StudioTypeChooser onCancel={section ? () => setChoosing(false) : undefined} vocabAllowed={page.vocabAllowed}
                            onPick={(type) => { editor.addContent(type); setChoosing(false) }} />
                    ) : (
                        // `key` — bo'lim almashsa o'ng tomon boshidan ochiladi.
                        <div key={section.draft.key} className="grid min-h-0 flex-1 lg:grid-cols-2">
                            <StudioPreview draft={section.draft} activeKey={active} onPick={reveal} />
                            <div ref={setContainer} className="min-h-0 overflow-y-auto border-border-base lg:border-l">
                                <StudioSection card={section} canSaveAlone={!page.isNew}
                                    isSaving={page.savingKey === section.draft.key}
                                    onChange={(d) => editor.updateDraft(section.draft.key, d)}
                                    onSave={() => page.saveContent(section.draft.key)}
                                    onDelete={() => page.deleteContent(section.draft.key)}
                                    onActive={activate} onAdded={reveal} />
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}
