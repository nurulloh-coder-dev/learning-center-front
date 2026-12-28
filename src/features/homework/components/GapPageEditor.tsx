import { useRef, useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Button, Input } from '@/shared/ui'
import type { DraftError, GapPageDraft } from '../lib/contentDraft'
import { addGap, fromMarkup, gapAt, rangeAt, remap, removeGap, toMarkup, updateGap, type ComposerGap, type ComposerModel } from '../lib/gapComposer'
import { errorsAt } from './draftErrorText'
import { FieldError, RowControls, Toggle } from './EditorBits'
import { GapHighlighter } from './GapHighlighter'
import { GapList } from './GapList'
import { GapSettings } from './GapSettings'
import { InfoTip } from './InfoTip'

/**
 * Bitta sahifa. O'qituvchi ichki belgilarni (`[!…!]`, `[?…?]`) ko'rmaydi va matnni
 * to'xtovsiz yozadi: kursorni so'zga qo'yib (yoki so'zni belgilab) bo'shliq tugmasini
 * bossa — so'z bo'shliqqa aylanadi va matn ichida rangli bo'lib qoladi. Kursor bo'shliq
 * so'ziga tushsa, uning sozlamasi ochiladi. Belgili matn `lib/gapComposer.ts` da yig'iladi.
 */
export function GapPageEditor({ page, index, count, errors, onChange, onMove, onRemove }: {
    page: GapPageDraft
    index: number
    count: number
    errors: DraftError[]
    onChange: (p: GapPageDraft) => void
    onMove: (d: -1 | 1) => void
    onRemove?: () => void
}) {
    const { t } = useT()
    const area = useRef<HTMLTextAreaElement>(null)
    const model = fromMarkup(page.text)
    const [caret, setCaret] = useState({ start: 0, end: 0 })
    // "Tayyor" bosilgan bo'shliq — kursor boshqa joyga o'tmaguncha sozlamasi yopiq turadi.
    const [closedFor, setClosedFor] = useState<number | null>(null)
    const [needWord, setNeedWord] = useState(false)
    const [dropped, setDropped] = useState(0)
    const [showImage, setShowImage] = useState(!!page.imageUrl)
    const name = t('hw.pageN', { n: index + 1 })
    const pageErrors = errorsAt(t, errors, page.key)
    const commit = (next: ComposerModel) => onChange({ ...page, text: toMarkup(next) })
    const current = gapAt(model, caret.start, caret.end)
    const selectedGap = current && current.start !== closedFor ? current : undefined

    function moveCaret(start: number, end = start) {
        setCaret({ start, end })
        requestAnimationFrame(() => {
            area.current?.focus()
            area.current?.setSelectionRange(start, end)
        })
    }

    function makeGap(kind: ComposerGap['kind']) {
        // Kursor bo'shliq ichida bo'lsa — uning turini almashtiramiz.
        if (current) {
            commit(updateGap(model, current.start, { kind }))
            setClosedFor(null)
            return moveCaret(current.end)
        }
        const range = rangeAt(model.plain, caret.start, caret.end)
        if (!range) return setNeedWord(true)
        setNeedWord(false)
        setClosedFor(null)
        commit(addGap(model, range.start, range.end, kind))
        // Kursor so'z oxirida qoladi — o'qituvchi yozishda davom etadi, tanlovda esa variantlar oynasi ochiq.
        moveCaret(range.end)
    }

    return (
        <section aria-label={name} className="rounded-card border border-border-strong bg-surface-muted p-3 sm:p-4">
            <header className="mb-2 flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-fg">
                    {name} <span className="font-normal text-fg-muted">· {t('hw.gap.count', { count: model.gaps.length })}</span>
                </h4>
                <RowControls name={name} index={index} count={count} onMove={onMove} onRemove={onRemove} />
            </header>

            <div className="mb-2 flex flex-wrap gap-2">
                {/* mousedown'da fokus ketmasin — kursor o'rni yo'qolmaydi. */}
                <Button size="sm" variant="secondary" onMouseDown={(e) => e.preventDefault()} onClick={() => makeGap('TEXT')}>
                    ＿ {t('hw.gap.addTyped')}
                </Button>
                <Button size="sm" variant="secondary" onMouseDown={(e) => e.preventDefault()} onClick={() => makeGap('CHOICE')}>
                    ▾ {t('hw.gap.addChoice')}
                </Button>
                {!showImage && <Button size="sm" variant="ghost" onClick={() => setShowImage(true)}>+ {t('hw.mc.material.imageUrl')}</Button>}
            </div>

            {showImage && (
                <div className="mb-2 flex items-center gap-2">
                    {page.imageUrl && <img src={page.imageUrl} alt="" className="size-10 rounded-md border border-border-base object-cover" />}
                    <Input aria-label={t('hw.imageUrl')} placeholder={t('hw.imageUrl')} value={page.imageUrl}
                        onChange={(e) => onChange({ ...page, imageUrl: e.target.value })} />
                </div>
            )}

            <GapHighlighter model={model} selected={selectedGap?.start ?? null} textareaRef={area}
                label={t('hw.gap.text', { n: index + 1 })} placeholder={t('hw.gap.placeholder')} invalid={pageErrors.length > 0}
                onText={(plain) => {
                    const next = remap(model, plain)
                    if (next.dropped) setDropped((n) => n + next.dropped)
                    commit(next.model)
                }}
                onCaret={(start, end) => {
                    setCaret({ start, end })
                    setNeedWord(false)
                    if (gapAt(model, start, end)?.start !== closedFor) setClosedFor(null)
                }} />
            <p className={cn('mt-1 text-xs', needWord ? 'font-medium text-warning-fg' : 'text-fg-faint')}>
                {needWord ? t('hw.gap.needWord') : t('hw.gap.textHint')}
            </p>
            {dropped > 0 && <p role="status" className="mt-1 text-xs text-warning-fg">{t('hw.gap.dropped', { count: dropped })}</p>}
            <GapList model={model} selected={selectedGap?.start ?? null} onPick={(start) => {
                const g = model.gaps.find((x) => x.start === start)
                if (g) { setClosedFor(null); moveCaret(g.end) }
            }} />

            {selectedGap && (
                <GapSettings gap={selectedGap} answer={model.plain.slice(selectedGap.start, selectedGap.end)}
                    onChange={(patch) => commit(updateGap(model, selectedGap.start, patch))}
                    onRemove={() => { commit(removeGap(model, selectedGap.start)); moveCaret(selectedGap.end) }}
                    onClose={() => setClosedFor(selectedGap.start)} />
            )}
            {pageErrors.map((text) => <FieldError key={text}>{text}</FieldError>)}

            <div className="mt-3 flex flex-col gap-2">
                <span className="inline-flex items-center gap-2">
                    <Toggle checked={page.showWordBank} onChange={(showWordBank) => onChange({ ...page, showWordBank })}>
                        {t('hw.gap.wordBank')}
                    </Toggle>
                    <InfoTip label={t('hw.gap.wordBankWhat')}>{t('hw.gap.wordBankInfo')}</InfoTip>
                </span>
                {page.showWordBank && (
                    <Input aria-label={t('hw.gap.extraWords')} placeholder={t('hw.gap.extraWords')} value={page.extraWords}
                        onChange={(e) => onChange({ ...page, extraWords: e.target.value })} />
                )}
            </div>
        </section>
    )
}
