import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { ContentType } from '@/shared/types'
import { Button } from '@/shared/ui'
import { CONTENT_STYLE, CONTENT_TYPES } from '../contentTypeStyle'

/** Bo'lim turi tanlanadigan katta ekran — studiya shundan boshlanadi. */
export function StudioTypeChooser({ onPick, onCancel, vocabAllowed = true }: {
    onPick: (type: ContentType) => void
    onCancel?: () => void
    /** Til kursi bo'lmasa lug'at turi umuman ko'rsatilmaydi. */
    vocabAllowed?: boolean
}) {
    const { t } = useT()
    return (
        <section aria-labelledby="studio-pick" className="flex flex-1 flex-col items-center justify-center overflow-y-auto bg-surface-muted bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1px)] bg-size-[20px_20px] p-6">
            <h2 id="studio-pick" className="font-display text-2xl font-semibold text-fg">{t('hw.studio.pickType')}</h2>
            <p className="mt-2 max-w-xl text-center text-sm text-fg-muted">{t('hw.studio.pickTypeHint')}</p>
            <div className="mt-8 grid w-full max-w-4xl gap-4 sm:grid-cols-3">
                {CONTENT_TYPES.filter((type) => vocabAllowed || type !== 'VOCAB_PACK').map((type) => (
                    <button key={type} type="button" onClick={() => onPick(type)}
                        className="flex flex-col gap-4 rounded-card border border-border-base bg-surface-card p-6 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-md">
                        <span className={cn('grid size-12 place-items-center rounded-xl font-mono text-lg font-bold', CONTENT_STYLE[type].tile)}>
                            {CONTENT_STYLE[type].mark}
                        </span>
                        <span>
                            <span className="block text-lg font-semibold text-fg">{t(`hw.type.${type}`)}</span>
                            <span className="mt-1 block text-sm text-fg-muted">{t(`hw.typeHint.${type}`)}</span>
                        </span>
                    </button>
                ))}
            </div>
            <p className="mt-8 max-w-xl text-center text-xs text-fg-faint">{t('hw.meta.titleHint')}</p>
            {onCancel && <Button className="mt-4" variant="ghost" size="sm" onClick={onCancel}>{t('hw.studio.cancel')}</Button>}
        </section>
    )
}
