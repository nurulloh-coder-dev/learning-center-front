import type { DraftError } from '../lib/contentDraft'

/**
 * Bo'lim tahrirlagichlarining umumiy xususiyatlari. `onActive` — o'qituvchi qaysi blokda
 * (fokus); `onAdded` — yangi blok qo'shildi, studiya unga aylantiradi va ko'rinishini ochadi.
 */
export interface EditorProps<D> {
    draft: D
    errors: DraftError[]
    onChange: (d: D) => void
    onActive?: (key: string) => void
    onAdded?: (key: string) => void
}
