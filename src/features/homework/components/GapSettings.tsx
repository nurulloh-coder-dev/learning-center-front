import { useT } from '@/shared/i18n'
import { Button, IconButton, Input, TrashIcon } from '@/shared/ui'
import { choiceOrder, MAX_CHOICE_OPTIONS, type ComposerGap } from '../lib/gapComposer'

/**
 * Tanlangan bo'shliq: to'g'ri javob (matndagi so'z) va, tanlanadigan bo'lsa, boshqa
 * variantlar — jami ko'pi bilan 3 ta. `|` belgisi olib tashlanadi: u ichki ajratgich.
 */
export function GapSettings({ gap, answer, onChange, onRemove, onClose }: {
    gap: ComposerGap
    answer: string
    onChange: (patch: Partial<ComposerGap>) => void
    onRemove: () => void
    onClose: () => void
}) {
    const { t } = useT()
    const setWrong = (wrong: string[]) => onChange({ wrong, order: choiceOrder(answer, wrong) })
    const canAdd = gap.wrong.length < MAX_CHOICE_OPTIONS - 1

    return (
        <div className="mt-2 rounded-lg border border-border-base bg-surface-card p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-fg">
                    <span className="font-semibold">{t(gap.kind === 'CHOICE' ? 'hw.gap.addChoice' : 'hw.gap.addTyped')}</span>
                    <span className="text-fg-muted"> · {t('hw.gap.answer')}: </span>
                    <span className="font-semibold text-success-fg">{answer}</span>
                </p>
                <span className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={onRemove}>{t('hw.gap.removeGap')}</Button>
                    <Button size="sm" variant="secondary" onClick={onClose}>{t('hw.gap.done')}</Button>
                </span>
            </div>
            {gap.kind === 'CHOICE' && (
                <div className="mt-3 space-y-2">
                    <p className="text-xs text-fg-muted">{t('hw.gap.otherOptionsHint')}</p>
                    {gap.wrong.map((w, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <Input aria-label={t('hw.gap.otherOption', { n: i + 1 })} placeholder={t('hw.gap.otherOption', { n: i + 1 })}
                                value={w} autoFocus={i === gap.wrong.length - 1 && !w}
                                onChange={(e) => setWrong(gap.wrong.map((x, k) => (k === i ? e.target.value.replace(/\|/g, '') : x)))} />
                            <IconButton label={t('hw.remove', { name: t('hw.gap.otherOption', { n: i + 1 }) })} tone="danger"
                                onClick={() => setWrong(gap.wrong.filter((_, k) => k !== i))}>
                                <TrashIcon />
                            </IconButton>
                        </div>
                    ))}
                    {canAdd ? (
                        <button type="button" onClick={() => setWrong([...gap.wrong, ''])} className="text-sm font-medium text-accent hover:underline">
                            + {t('hw.gap.addOption')}
                        </button>
                    ) : (
                        <p className="text-xs text-fg-muted">{t('hw.gap.optionsMax', { count: MAX_CHOICE_OPTIONS })}</p>
                    )}
                </div>
            )}
        </div>
    )
}
