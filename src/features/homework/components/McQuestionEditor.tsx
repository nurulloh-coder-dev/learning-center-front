import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { IconButton, Input, TrashIcon } from '@/shared/ui'
import { newKey, type DraftError, type McQuestionDraft } from '../lib/contentDraft'
import { errorsAt } from './draftErrorText'
import { FieldError, RowControls } from './EditorBits'

/** Ekranda va telefonda sig'adigan chegara; backend tekshirmaydi — kelishilgan qoida. */
export const MAX_OPTIONS = 6

/**
 * Bitta savol: matn, variantlar va to'g'ri variant (radio). To'g'ri javob variantning
 * kaliti bilan saqlanadi — variant o'chirilsa yoki surilsa ham belgi o'z joyida qoladi.
 */
export function McQuestionEditor({
    question,
    index,
    count,
    errors,
    onChange,
    onMove,
    onRemove,
}: {
    question: McQuestionDraft
    index: number
    count: number
    errors: DraftError[]
    onChange: (q: McQuestionDraft) => void
    onMove: (d: -1 | 1) => void
    onRemove?: () => void
}) {
    const { t } = useT()
    const name = t('hw.mc.questionN', { n: index + 1 })
    const setOption = (key: string, text: string) =>
        onChange({ ...question, options: question.options.map((o) => (o.key === key ? { ...o, text } : o)) })

    function removeOption(key: string) {
        const options = question.options.filter((o) => o.key !== key)
        // To'g'ri variant o'chirilsa, belgi birinchisiga o'tadi — o'qituvchi ko'radi va tuzatadi.
        const correctKey = question.correctKey === key ? (options[0]?.key ?? '') : question.correctKey
        onChange({ ...question, options, correctKey })
    }

    return (
        <fieldset className="rounded-lg border border-border-base bg-surface-card p-3">
            <legend className="sr-only">{name}</legend>
            <div className="flex items-start gap-2">
                <span className="mt-2 w-6 shrink-0 text-right font-mono text-xs text-fg-faint">{index + 1}.</span>
                <Input aria-label={name} placeholder={t('hw.mc.question')} value={question.question}
                    onChange={(e) => onChange({ ...question, question: e.target.value })} />
                <RowControls name={name} index={index} count={count} onMove={onMove} onRemove={onRemove} />
            </div>
            <ul className="mt-2 space-y-1.5 pl-8">
                {question.options.map((option, i) => {
                    const correct = option.key === question.correctKey
                    return (
                        <li key={option.key}
                            className={cn('flex items-center gap-2 rounded-lg px-2 py-1', correct && 'bg-success-soft')}>
                            <input type="radio" name={`correct-${question.key}`} checked={correct}
                                aria-label={t('hw.mc.markCorrect', { n: i + 1 })}
                                onChange={() => onChange({ ...question, correctKey: option.key })}
                                className="size-4 shrink-0 cursor-pointer accent-success" />
                            <Input aria-label={t('hw.mc.optionN', { n: i + 1 })} placeholder={t('hw.mc.optionN', { n: i + 1 })}
                                value={option.text} onChange={(e) => setOption(option.key, e.target.value)} />
                            {correct && <span className="shrink-0 text-xs font-semibold text-success-fg">{t('hw.mc.correct')}</span>}
                            <IconButton label={t('hw.remove', { name: t('hw.mc.optionN', { n: i + 1 }) })} tone="danger"
                                disabled={question.options.length <= 2} onClick={() => removeOption(option.key)}>
                                <TrashIcon />
                            </IconButton>
                        </li>
                    )
                })}
            </ul>
            <div className="pl-8">
                {question.options.length < MAX_OPTIONS ? (
                    <button type="button" className="mt-1.5 px-2 text-sm font-medium text-accent hover:underline"
                        onClick={() => onChange({ ...question, options: [...question.options, { key: newKey(), text: '' }] })}>
                        + {t('hw.mc.addOption')}
                    </button>
                ) : (
                    <p className="mt-1.5 px-2 text-xs text-fg-muted">{t('hw.mc.optionsMax', { count: MAX_OPTIONS })}</p>
                )}
                {errorsAt(t, errors, question.key).map((text) => (
                    <FieldError key={text}>{text}</FieldError>
                ))}
            </div>
        </fieldset>
    )
}
