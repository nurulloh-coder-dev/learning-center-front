import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Input } from '@/shared/ui'
import { emptyMcPage, emptyQuestion, move, type ContentDraft, type DraftError, type McPageDraft } from '../lib/contentDraft'
import { errorsAt } from './draftErrorText'
import { AddRowButton, FieldError, RowControls, TextArea } from './EditorBits'
import { McQuestionEditor } from './McQuestionEditor'
import type { EditorProps } from './editorProps'

type McDraft = Extract<ContentDraft, { type: 'MULTIPLE_CHOICE' }>
type Material = 'passage' | 'imageUrl' | 'audioKey'
const MATERIALS: Material[] = ['passage', 'imageUrl', 'audioKey']

/**
 * Test: sahifalar. Har sahifada ixtiyoriy material (matn, rasm, audio) va savollar.
 * "Yangi savol" — yangi SAHIFA: o'quvchi har savolni alohida sahifada ko'radi. Bitta
 * matnga bir nechta savol kerak bo'lsa (reading), sahifa ichidagi "Savol qo'shish".
 */
export function McEditor({ draft, errors, onChange, onActive, onAdded }: EditorProps<McDraft>) {
    const { t } = useT()
    const setPages = (pages: McPageDraft[]) => onChange({ ...draft, pages })
    const setPage = (page: McPageDraft) => setPages(draft.pages.map((p) => (p.key === page.key ? page : p)))

    return (
        <div className="space-y-4">
            {draft.pages.map((page, index) => (
                <div key={page.key} data-block={page.key} onFocusCapture={() => onActive?.(page.key)} className="scroll-mt-4">
                    <McPageCard page={page} index={index} count={draft.pages.length} errors={errors}
                        onChange={setPage} onMove={(d) => setPages(move(draft.pages, index, d))}
                        onRemove={draft.pages.length > 1 ? () => setPages(draft.pages.filter((p) => p.key !== page.key)) : undefined} />
                </div>
            ))}
            <AddRowButton onClick={() => {
                const page = emptyMcPage()
                setPages([...draft.pages, page])
                onAdded?.(page.key)
            }}>{t('hw.mc.addQuestionPage')}</AddRowButton>
        </div>
    )
}

function McPageCard({ page, index, count, errors, onChange, onMove, onRemove }: {
    page: McPageDraft
    index: number
    count: number
    errors: DraftError[]
    onChange: (p: McPageDraft) => void
    onMove: (d: -1 | 1) => void
    onRemove?: () => void
}) {
    const { t } = useT()
    // Bo'sh material maydoni ko'rinmaydi — o'qituvchi kerakligini o'zi qo'shadi.
    const [shown, setShown] = useState<Material[]>(() => MATERIALS.filter((m) => page[m].trim()))
    const name = t('hw.pageN', { n: index + 1 })
    const setQuestions = (questions: McPageDraft['questions']) => onChange({ ...page, questions })

    return (
        <section aria-label={name} className="rounded-card border border-border-strong bg-surface-muted p-3 sm:p-4">
            <header className="mb-3 flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-fg">{name}</h4>
                <RowControls name={name} index={index} count={count} onMove={onMove} onRemove={onRemove} />
            </header>

            <div className="mb-3 flex flex-wrap gap-2">
                {MATERIALS.map((m) => {
                    const on = shown.includes(m)
                    return (
                        <button key={m} type="button" aria-pressed={on}
                            onClick={() => {
                                setShown(on ? shown.filter((x) => x !== m) : [...shown, m])
                                if (on) onChange({ ...page, [m]: '' })
                            }}
                            className={cn('rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                                on ? 'border-accent bg-accent-soft text-accent-fg' : 'border-border-strong text-fg-muted hover:bg-surface-hover')}>
                            {on ? '✓ ' : '+ '}
                            {t(`hw.mc.material.${m}`)}
                        </button>
                    )
                })}
            </div>

            <div className="space-y-2">
                {shown.includes('passage') && (
                    <TextArea aria-label={t('hw.mc.material.passage')} placeholder={t('hw.mc.passageHint')} value={page.passage}
                        className="min-h-40" onChange={(e) => onChange({ ...page, passage: e.target.value })} />
                )}
                {shown.includes('imageUrl') && (
                    <div className="flex items-center gap-2">
                        {page.imageUrl && <img src={page.imageUrl} alt="" className="size-10 rounded-md border border-border-base object-cover" />}
                        <Input aria-label={t('hw.imageUrl')} placeholder={t('hw.imageUrl')} value={page.imageUrl}
                            onChange={(e) => onChange({ ...page, imageUrl: e.target.value })} />
                    </div>
                )}
                {shown.includes('audioKey') && (
                    <Input aria-label={t('hw.mc.material.audioKey')} placeholder={t('hw.mc.audioHint')} value={page.audioKey}
                        onChange={(e) => onChange({ ...page, audioKey: e.target.value })} />
                )}
            </div>

            <div className="mt-3 space-y-2">
                {page.questions.map((q, i) => (
                    <McQuestionEditor key={q.key} question={q} index={i} count={page.questions.length} errors={errors}
                        onChange={(next) => setQuestions(page.questions.map((x) => (x.key === q.key ? next : x)))}
                        onMove={(d) => setQuestions(move(page.questions, i, d))}
                        onRemove={page.questions.length > 1 ? () => setQuestions(page.questions.filter((x) => x.key !== q.key)) : undefined} />
                ))}
                <AddRowButton onClick={() => setQuestions([...page.questions, emptyQuestion()])}>{t('hw.mc.addQuestionHere')}</AddRowButton>
                {errorsAt(t, errors, page.key).map((text) => (
                    <FieldError key={text}>{text}</FieldError>
                ))}
            </div>
        </section>
    )
}
