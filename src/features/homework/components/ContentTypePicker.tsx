import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { ContentType } from '@/shared/types'
import { CONTENT_STYLE, CONTENT_TYPES } from './contentTypeStyle'

/** "Bo'lim qo'shish" — uch tur, har biri nima ekanini bir qatorda tushuntiradi. */
export function ContentTypePicker({ onPick }: { onPick: (type: ContentType) => void }) {
    const { t } = useT()
    return (
        <section aria-labelledby="hw-add-content" className="rounded-card border border-dashed border-border-strong p-4">
            <h3 id="hw-add-content" className="mb-3 text-sm font-semibold text-fg">{t('hw.content.add')}</h3>
            <div className="grid gap-2 sm:grid-cols-3">
                {CONTENT_TYPES.map((type) => (
                    <button key={type} type="button" onClick={() => onPick(type)}
                        className="flex items-start gap-3 rounded-lg border border-border-base bg-surface-card p-3 text-left transition-colors hover:border-accent hover:bg-surface-hover">
                        <span className={cn('grid size-9 shrink-0 place-items-center rounded-lg font-mono text-sm font-bold', CONTENT_STYLE[type].tile)}>
                            {CONTENT_STYLE[type].mark}
                        </span>
                        <span>
                            <span className="block text-sm font-semibold text-fg">{t(`hw.type.${type}`)}</span>
                            <span className="mt-0.5 block text-xs text-fg-muted">{t(`hw.typeHint.${type}`)}</span>
                        </span>
                    </button>
                ))}
            </div>
        </section>
    )
}
