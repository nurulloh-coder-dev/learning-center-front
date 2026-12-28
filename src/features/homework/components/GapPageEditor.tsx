import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Button, Input } from '@/shared/ui'
import type { DraftError, GapPageDraft } from '../lib/contentDraft'
import { addGap, fromMarkup, remap, removeGap, segments, toMarkup, updateGap, type ComposerGap, type ComposerModel } from '../lib/gapComposer'
import { errorsAt } from './draftErrorText'
import { FieldError, RowControls, TextArea, Toggle } from './EditorBits'
import { GapSettings } from './GapSettings'
import { GapWordView } from './GapWordView'
import { InfoTip } from './InfoTip'

type Mode = 'text' | 'gaps'

/**
 * Bitta sahifa. O'qituvchi ichki belgilarni (`[!…!]`, `[?…?]`) ko'rmaydi: "Matn" da
 * oddiy matn yozadi, keyin bo'shliq tugmasini bosib matndagi so'zni tanlaydi.
 * Belgili matn (backendga ketadigani) `lib/gapComposer.ts` da yig'iladi.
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
    const model = fromMarkup(page.text)
    const [mode, setMode] = useState<Mode>(model.plain.trim() ? 'gaps' : 'text')
    const [picking, setPicking] = useState<ComposerGap['kind'] | null>(null)
    const [selected, setSelected] = useState<number | null>(null)
    const [dropped, setDropped] = useState(0)
    const [showImage, setShowImage] = useState(!!page.imageUrl)
    const name = t('hw.pageN', { n: index + 1 })
    const pageErrors = errorsAt(t, errors, page.key)
    const commit = (next: ComposerModel) => onChange({ ...page, text: toMarkup(next) })
    const selectedGap = model.gaps.find((g) => g.start === selected)

    function startPicking(kind: ComposerGap['kind']) {
        setSelected(null)
        if (!model.plain.trim()) return setMode('text')
        setMode('gaps')
        setPicking(picking === kind ? null : kind)
    }

    function pickWord(start: number, end: number) {
        if (!picking) return
        commit(addGap(model, start, end, picking))
        // Tanlovda darhol boshqa variantlarni yozish oynasi ochiladi.
        setSelected(picking === 'CHOICE' ? start : null)
        setPicking(null)
    }

    // Faol tugma — boshqa variant; ustiga rang klassi qo'shilmaydi (qarama-qarshi klasslar).
    const tab = (active: boolean) => (active ? 'primary' : 'secondary')

    return (
        <section aria-label={name} className="rounded-card border border-border-strong bg-surface-muted p-3 sm:p-4">
            <header className="mb-2 flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-fg">
                    {name} <span className="font-normal text-fg-muted">· {t('hw.gap.count', { count: model.gaps.length })}</span>
                </h4>
                <RowControls name={name} index={index} count={count} onMove={onMove} onRemove={onRemove} />
            </header>

            <div className="mb-2 flex flex-wrap gap-2">
                <Button size="sm" variant={tab(mode === 'text')} aria-pressed={mode === 'text'}
                    onClick={() => { setPicking(null); setSelected(null); setMode(mode === 'text' ? 'gaps' : 'text') }}>
                    ✎ {t('hw.gap.modeText')}
                </Button>
                <Button size="sm" variant={tab(picking === 'TEXT')} aria-pressed={picking === 'TEXT'} onClick={() => startPicking('TEXT')}>
                    ＿ {t('hw.gap.addTyped')}
                </Button>
                <Button size="sm" variant={tab(picking === 'CHOICE')} aria-pressed={picking === 'CHOICE'} onClick={() => startPicking('CHOICE')}>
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

            {mode === 'text' ? (
                <>
                    <TextArea aria-label={t('hw.gap.text', { n: index + 1 })} value={model.plain} placeholder={t('hw.gap.placeholder')}
                        className="min-h-28 text-[15px]" autoFocus={!model.plain}
                        onChange={(e) => {
                            const next = remap(model, e.target.value)
                            if (next.dropped) setDropped((n) => n + next.dropped)
                            commit(next.model)
                        }} />
                    <p className="mt-1 text-xs text-fg-faint">{t('hw.gap.textHint')}</p>
                </>
            ) : (
                <>
                    <p className={cn('mb-1.5 text-xs', picking ? 'font-medium text-accent' : 'text-fg-faint')}>
                        {picking ? t('hw.gap.pickWord') : model.gaps.length ? t('hw.gap.clickGap') : t('hw.gap.noGapsYet')}
                    </p>
                    <GapWordView parts={segments(model)} picking={!!picking} selected={selected} onWord={pickWord}
                        onGap={(start) => { setPicking(null); setSelected(selected === start ? null : start) }} />
                </>
            )}
            {dropped > 0 && <p role="status" className="mt-1 text-xs text-warning-fg">{t('hw.gap.dropped', { count: dropped })}</p>}

            {selectedGap && (
                <GapSettings gap={selectedGap} answer={model.plain.slice(selectedGap.start, selectedGap.end)}
                    onChange={(patch) => commit(updateGap(model, selectedGap.start, patch))}
                    onRemove={() => { commit(removeGap(model, selectedGap.start)); setSelected(null) }}
                    onClose={() => setSelected(null)} />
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
