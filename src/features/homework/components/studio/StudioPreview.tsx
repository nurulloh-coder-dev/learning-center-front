import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { IconButton } from '@/shared/ui'
import type { ContentDraft } from '../../lib/contentDraft'
import { blockKeys, toChoicePage, toGapPage } from '../../lib/previewView'
import { GapStep } from '../runner/GapStep'
import { McStep } from '../runner/McStep'
import { VocabPreview } from './VocabPreview'

/**
 * Chap tomon: o'quvchi ko'radigan sahifa — bajarish oynasidagi komponentlarning o'zi,
 * qoralamadan jonli chiziladi. Qaysi sahifa — o'ngdagi faol blok; ‹ › o'ngni ham suradi.
 */
export function StudioPreview({ draft, activeKey, onPick }: {
    draft: ContentDraft
    activeKey: string | null
    onPick: (key: string) => void
}) {
    const { t } = useT()
    const keys = blockKeys(draft)
    const index = Math.max(0, keys.indexOf(activeKey ?? ''))
    const key = keys[index]

    return (
        <section aria-label={t('hw.studio.preview')}
            className="flex min-h-0 flex-col bg-surface-muted bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1px)] bg-size-[20px_20px] p-4 sm:p-6 max-lg:max-h-[50vh] lg:overflow-y-auto">
            <header className="mb-3 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-wide text-fg-faint uppercase">{t('hw.studio.preview')}</span>
                <span className="flex items-center gap-1">
                    <IconButton label={t('hw.studio.prev')} disabled={index === 0} onClick={() => onPick(keys[index - 1])}>‹</IconButton>
                    <span className="font-mono text-sm text-fg-muted">{t('hw.studio.position', { n: index + 1, total: keys.length })}</span>
                    <IconButton label={t('hw.studio.next')} disabled={index >= keys.length - 1} onClick={() => onPick(keys[index + 1])}>›</IconButton>
                </span>
            </header>
            <div className="mx-auto w-full max-w-2xl rounded-card border border-border-base bg-surface-card p-4 shadow-md sm:p-6">
                {/* `key` — sahifa almashsa, sinab ko'rilgan javoblar tozalanadi. */}
                {key && <PreviewPage key={key} draft={draft} itemKey={key} />}
            </div>
        </section>
    )
}

function PreviewPage({ draft, itemKey }: { draft: ContentDraft; itemKey: string }) {
    const { t } = useT()
    const [answers, setAnswers] = useState<Record<string, string>>({})
    const setAnswer = (k: string, v: string) => setAnswers((a) => ({ ...a, [k]: v }))
    const hint = <p className="py-10 text-center text-sm text-fg-muted">{t('hw.studio.startTyping')}</p>

    if (draft.type === 'MULTIPLE_CHOICE') {
        const page = draft.pages.find((p) => p.key === itemKey)
        if (!page) return null
        const view = toChoicePage(page)
        const blank = !view.passage && !view.imageUrl && view.questions.every((q) => !q.question.trim() && q.options.every((o) => !o.trim()))
        if (blank) return hint
        // Hali yozilmagan joy bo'sh qolmasin — o'qituvchi qayerga nima tushishini ko'rsin.
        const shown = { ...view, questions: view.questions.map((q) => ({ ...q, question: q.question || '…', options: q.options.map((o) => o || '…') })) }
        return <McStep page={shown} answers={answers} onAnswer={setAnswer} />
    }
    if (draft.type === 'GAP_FILLING') {
        const page = draft.pages.find((p) => p.key === itemKey)
        if (!page || !page.text.trim()) return hint
        return <GapStep page={toGapPage(page)} answers={answers} onAnswer={setAnswer} />
    }
    return <VocabPreview draft={draft} itemKey={itemKey} hint={hint} answers={answers} onAnswers={(v) => setAnswers((a) => ({ ...a, ...v }))} />
}
