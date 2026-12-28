import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { Button } from '@/shared/ui'
import { emptyGapPage, move, type ContentDraft, type GapPageDraft } from '../lib/contentDraft'
import { splitPages } from '../lib/gapSyntax'
import { AddRowButton, TextArea } from './EditorBits'
import { GapPageEditor } from './GapPageEditor'
import type { EditorProps } from './editorProps'

type GapDraft = Extract<ContentDraft, { type: 'GAP_FILLING' }>

/** Bo'shliqni to'ldirish: sahifalar. Ko'p sahifani bitta matnda `---` bilan yozish ham mumkin. */
export function GapEditor({ draft, errors, onChange, onActive, onAdded }: EditorProps<GapDraft>) {
    const { t } = useT()
    const [bulkOpen, setBulkOpen] = useState(false)
    const [bulk, setBulk] = useState('')
    const setPages = (pages: GapPageDraft[]) => onChange({ ...draft, pages })

    function addBulk() {
        // Bo'sh sahifa (yangi bo'limdagi birinchisi) o'rniga qo'yiladi, to'ldirilganlari qoladi.
        const kept = draft.pages.filter((p) => p.id || p.text.trim())
        setPages([...kept, ...splitPages(bulk).map((text) => emptyGapPage(text))])
        setBulk('')
        setBulkOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Button variant="ghost" size="sm" onClick={() => setBulkOpen((v) => !v)}>
                    {t('hw.gap.bulk')}
                </Button>
            </div>
            {bulkOpen && (
                <div className="rounded-lg border border-border-base bg-surface-muted p-3">
                    <p className="mb-2 text-xs text-fg-muted">{t('hw.gap.bulkHint')}</p>
                    <TextArea aria-label={t('hw.gap.bulk')} value={bulk} onChange={(e) => setBulk(e.target.value)}
                        className="min-h-40 font-mono text-xs"
                        placeholder={'1. Gehen Sie [!durch!] den Garten.\n---\n2. I [?go*|went?] home.'} />
                    <div className="mt-2 flex justify-end">
                        <Button size="sm" variant="primary" disabled={!bulk.trim()} onClick={addBulk}>
                            {t('hw.gap.bulkAdd')}
                        </Button>
                    </div>
                </div>
            )}
            {draft.pages.map((page, index) => (
                <div key={page.key} data-block={page.key} onFocusCapture={() => onActive?.(page.key)} className="scroll-mt-4">
                    <GapPageEditor page={page} index={index} count={draft.pages.length} errors={errors}
                        onChange={(next) => setPages(draft.pages.map((p) => (p.key === page.key ? next : p)))}
                        onMove={(d) => setPages(move(draft.pages, index, d))}
                        onRemove={draft.pages.length > 1 ? () => setPages(draft.pages.filter((p) => p.key !== page.key)) : undefined} />
                </div>
            ))}
            <AddRowButton onClick={() => {
                const page = emptyGapPage()
                setPages([...draft.pages, page])
                onAdded?.(page.key)
            }}>{t('hw.addPage')}</AddRowButton>
        </div>
    )
}
