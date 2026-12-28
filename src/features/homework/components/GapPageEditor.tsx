import { useRef, useState } from 'react'
import { useT } from '@/shared/i18n'
import { Button, Input } from '@/shared/ui'
import type { DraftError, GapPageDraft } from '../lib/contentDraft'
import { checkGapText } from '../lib/gapSyntax'
import { errorsAt } from './draftErrorText'
import { FieldError, RowControls, TextArea, Toggle } from './EditorBits'
import { GapPreview } from './GapPreview'

/**
 * Bitta sahifa: matn, uning ustida "bo'shliq qo'yish" tugmalari, pastida jonli
 * ko'rinish. Tugma belgilangan so'zni o'raydi — o'qituvchi qavslarni yodlamasin.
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
    const [showImage, setShowImage] = useState(!!page.imageUrl)
    const name = t('hw.pageN', { n: index + 1 })
    const gapCount = checkGapText(page.text).gaps.length
    const pageErrors = errorsAt(t, errors, page.key)

    function wrap(kind: 'TEXT' | 'CHOICE') {
        const el = area.current
        if (!el) return
        const { selectionStart: a, selectionEnd: b, value } = el
        const word = value.slice(a, b).trim() || t('hw.gap.word')
        const inserted = kind === 'TEXT' ? `[!${word}!]` : `[?${word}*|?]`
        onChange({ ...page, text: value.slice(0, a) + inserted + value.slice(b) })
        // Tanlov bo'shlig'ida kursor "|" dan keyin turadi — keyingi variantni darhol yozish uchun.
        const caret = a + inserted.length - 2
        requestAnimationFrame(() => {
            el.focus()
            el.setSelectionRange(caret, caret)
        })
    }

    return (
        <section aria-label={name} className="rounded-card border border-border-strong bg-surface-muted p-3 sm:p-4">
            <header className="mb-2 flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-fg">
                    {name} <span className="font-normal text-fg-muted">· {t('hw.gap.count', { count: gapCount })}</span>
                </h4>
                <RowControls name={name} index={index} count={count} onMove={onMove} onRemove={onRemove} />
            </header>

            <div className="mb-2 flex flex-wrap gap-2">
                <Button size="sm" variant="secondary" onClick={() => wrap('TEXT')}>
                    {t('hw.gap.insertTyped')}
                </Button>
                <Button size="sm" variant="secondary" onClick={() => wrap('CHOICE')}>
                    {t('hw.gap.insertChoice')}
                </Button>
                {!showImage && (
                    <Button size="sm" variant="ghost" onClick={() => setShowImage(true)}>
                        + {t('hw.mc.material.imageUrl')}
                    </Button>
                )}
            </div>

            {showImage && (
                <div className="mb-2 flex items-center gap-2">
                    {page.imageUrl && <img src={page.imageUrl} alt="" className="size-10 rounded-md border border-border-base object-cover" />}
                    <Input aria-label={t('hw.imageUrl')} placeholder={t('hw.imageUrl')} value={page.imageUrl}
                        onChange={(e) => onChange({ ...page, imageUrl: e.target.value })} />
                </div>
            )}

            <TextArea ref={area} aria-label={t('hw.gap.text', { n: index + 1 })} value={page.text}
                placeholder={t('hw.gap.placeholder')} className="min-h-28 font-mono text-[13px]"
                aria-invalid={pageErrors.length > 0}
                onChange={(e) => onChange({ ...page, text: e.target.value })} />
            <p className="mt-1 text-xs text-fg-faint">{t('hw.gap.syntaxHint')}</p>
            {pageErrors.map((text) => (
                <FieldError key={text}>{text}</FieldError>
            ))}

            <div className="mt-3">
                <GapPreview text={page.text} />
            </div>

            <div className="mt-3 flex flex-col gap-2">
                <Toggle checked={page.showWordBank} onChange={(showWordBank) => onChange({ ...page, showWordBank })}>
                    {t('hw.gap.wordBank')}
                </Toggle>
                {page.showWordBank && (
                    <Input aria-label={t('hw.gap.extraWords')} placeholder={t('hw.gap.extraWords')} value={page.extraWords}
                        onChange={(e) => onChange({ ...page, extraWords: e.target.value })} />
                )}
            </div>
        </section>
    )
}
