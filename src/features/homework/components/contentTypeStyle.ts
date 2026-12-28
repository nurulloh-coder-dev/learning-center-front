import type { BadgeTone } from '@/shared/ui'
import type { ContentType } from '@/shared/types'

/** Har bo'lim turi o'z rangi va belgisi bilan — ro'yxatda ko'z bilan tez ajraladi. */
export const CONTENT_STYLE: Record<ContentType, { tone: BadgeTone; mark: string; tile: string }> = {
    VOCAB_PACK: { tone: 'purple', mark: 'Aa', tile: 'bg-purple-soft text-purple-fg' },
    MULTIPLE_CHOICE: { tone: 'accent', mark: '✓', tile: 'bg-accent-soft text-accent-fg' },
    GAP_FILLING: { tone: 'amber', mark: '_ _', tile: 'bg-amber-soft text-amber-fg' },
}

export const CONTENT_TYPES: ContentType[] = ['VOCAB_PACK', 'MULTIPLE_CHOICE', 'GAP_FILLING']
