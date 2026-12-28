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
import { ImageField } from './MediaFields'

/**
 * Bitta sahifa. O'qituvchi ichki belgilarni (`[!…!]`, `[?…?]`) ko'rmaydi va matnni
 * to'xtovsiz yozadi. Bo'shliq: avval tugma (1 yoki 2), keyin matndagi so'z bosiladi —
 * so'z matn ichida rangli bo'lib qoladi. Belgilangan matn bo'lsa, tugmaning o'zi yetadi.
 * Kursor bo'shliq so'ziga tushsa, uning sozlamasi ochiladi. Belgili matn `lib/gapComposer.ts` da.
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
    const [picking, setPicking] = useState<ComposerGap['kind'] | null>(null)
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

    /** Oraliqni bo'shliq qiladi; u allaqachon bo'shliq bo'lsa — turini almashtiradi. */
    function mark(start: number, end: number, kind: ComposerGap['kind']) {
        setPicking(null)
        setClosedFor(null)
        const inside = gapAt(model, start, end)
        if (inside) return commit(updateGap(model, inside.start, { kind }))
        const range = rangeAt(model.plain, start, end)
        if (range) commit(addGap(model, range.start, range.end, kind))
    }

    function pressButton(kind: ComposerGap['kind']) {
        // So'z belgilab qo'yilgan bo'lsa — darhol; aks holda keyingi bosilgan so'z kutiladi.
        if (caret.end > caret.start) return mark(caret.start, caret.end, kind)
        setPicking(picking === kind ? null : kind)
        area.current?.focus()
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
                <Button size="sm" variant={picking === 'TEXT' ? 'primary' : 'secondary'} aria-pressed={picking === 'TEXT'}
                    onMouseDown={(e) => e.preventDefault()} onClick={() => pressButton('TEXT')}>
                    ＿ {t('hw.gap.addTyped')}
                </Button>
                <Button size="sm" variant={picking === 'CHOICE' ? 'primary' : 'secondary'} aria-pressed={picking === 'CHOICE'}
                    onMouseDown={(e) => e.preventDefault()} onClick={() => pressButton('CHOICE')}>
                    ▾ {t('hw.gap.addChoice')}
                </Button>
                {!showImage && <Button size="sm" variant="ghost" onClick={() => setShowImage(true)}>+ {t('hw.mc.material.imageUrl')}</Button>}
            </div>

            {showImage && (
                <div className="mb-2">
                    <ImageField value={page.imageUrl} onChange={(imageUrl) => onChange({ ...page, imageUrl })} />
                </div>
            )}

            <GapHighlighter model={model} selected={selectedGap?.start ?? null} textareaRef={area}
                label={t('hw.gap.text', { n: index + 1 })} placeholder={t('hw.gap.placeholder')} invalid={pageErrors.length > 0}
                picking={!!picking} onCancel={() => setPicking(null)}
                onPick={(start, end) => picking && mark(start, end, picking)}
                onText={(plain) => {
                    const next = remap(model, plain)
                    if (next.dropped) setDropped((n) => n + next.dropped)
                    commit(next.model)
                }}
                onCaret={(start, end) => {
                    setCaret({ start, end })
                    if (gapAt(model, start, end)?.start !== closedFor) setClosedFor(null)
                }} />
            <p className={cn('mt-1 text-xs', picking ? 'font-medium text-accent' : 'text-fg-faint')}>
                {picking ? t('hw.gap.pickWord') : t('hw.gap.textHint')}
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
