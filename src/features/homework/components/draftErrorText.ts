import type { LocaleContextValue } from '@/shared/i18n'
import type { DraftError } from '../lib/contentDraft'
import { fromMarkup } from '../lib/gapComposer'

type T = LocaleContextValue['t']

/** Tahrirlagich xatosining matni — qaysi element yonida chiqishini `error.at` aytadi. */
export function draftErrorText(t: T, error: DraftError): string {
    if (error.code !== 'gap') return t(`hw.error.${error.code}`)
    const gap = error.gap
    // Ichki belgilar ko'rsatilmaydi: `[?went*|?]` o'rniga o'qituvchi yozgan so'z — "went".
    return 'snippet' in gap ? t(`hw.gapError.${gap.code}`, { snippet: fromMarkup(gap.snippet).plain.trim() }) : t(`hw.gapError.${gap.code}`)
}

/** Shu elementga tegishli xatolar matni. */
export function errorsAt(t: T, errors: DraftError[], key: string): string[] {
    return errors.filter((e) => e.at === key).map((e) => draftErrorText(t, e))
}
