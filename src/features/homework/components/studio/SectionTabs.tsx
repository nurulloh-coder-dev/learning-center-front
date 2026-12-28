import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { EditorCard } from '../../hooks/useHomeworkEditor'
import { CONTENT_STYLE } from '../contentTypeStyle'

/** Vazifaning bo'limlari — yorliqlar qatori; bosilgani studiyada ochiladi. Oxirida "+ Bo'lim qo'shish". */
export function SectionTabs({ cards, activeKey, choosing, onSelect, onAdd }: {
    cards: EditorCard[]
    activeKey: string | null
    choosing: boolean
    onSelect: (key: string) => void
    onAdd: () => void
}) {
    const { t } = useT()
    if (cards.length === 0) return null
    return (
        <nav aria-label={t('hw.studio.sections')} className="flex gap-2 overflow-x-auto border-b border-border-base bg-surface px-4 py-2">
            {cards.map((card, i) => {
                const active = !choosing && card.draft.key === activeKey
                const style = CONTENT_STYLE[card.draft.type]
                return (
                    <button key={card.draft.key} type="button" aria-current={active ? 'page' : undefined} onClick={() => onSelect(card.draft.key)}
                        className={cn('flex shrink-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 text-sm transition-colors',
                            active ? 'border-accent bg-accent-soft font-semibold text-accent-fg' : 'border-border-base bg-surface-card text-fg hover:bg-surface-hover')}>
                        <span className={cn('grid size-6 place-items-center rounded-md font-mono text-[11px] font-bold', style.tile)}>{style.mark}</span>
                        {i + 1}. {t(`hw.type.${card.draft.type}`)}
                        {card.errors.length > 0 ? <span className="size-2 rounded-full bg-danger" aria-label={t('hw.badge.errors', { count: card.errors.length })} />
                            : (card.isNew || card.dirty) && <span className="size-2 rounded-full bg-warning" aria-label={t('hw.badge.unsaved')} />}
                    </button>
                )
            })}
            <button type="button" onClick={onAdd} aria-pressed={choosing}
                className={cn('shrink-0 rounded-lg border border-dashed px-3 py-1.5 text-sm font-medium',
                    choosing ? 'border-accent text-accent' : 'border-border-strong text-fg-muted hover:text-fg')}>
                + {t('hw.content.add')}
            </button>
        </nav>
    )
}
