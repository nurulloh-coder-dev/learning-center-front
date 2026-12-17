// Sayt tillari. Til URL'dan aniqlanadi (`/...` — o'zbek lotin, `/uz-cyrl/...`
// — o'zbek kirill, `/ru/...`, `/en/...`): Google har tilni alohida sahifa
// sifatida ko'rishi uchun. Ilgari til localStorage'da edi va qidiruv tizimi
// faqat o'zbekcha nusxani ko'rardi.
export const LOCALES = ['uz', 'uz-cyrl', 'ru', 'en'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'uz'

/** Til almashtirgichdagi qisqa nom. */
export const LOCALE_SHORT_LABELS: Record<Locale, string> = {
  uz: "O'z",
  'uz-cyrl': 'Ўз',
  ru: 'Ру',
  en: 'En',
}

export const LOCALE_LABELS: Record<Locale, string> = {
  uz: "O'zbekcha",
  'uz-cyrl': 'Ўзбекча',
  ru: 'Русский',
  en: 'English',
}

/** `<html lang>` va hreflang qiymati (BCP 47): o'zbek tilining ikki yozuvi ajratiladi. */
export const HTML_LANG: Record<Locale, string> = {
  uz: 'uz-Latn',
  'uz-cyrl': 'uz-Cyrl',
  ru: 'ru',
  en: 'en',
}

/** Open Graph `og:locale` qiymati (yozuv turini qo'llamaydi). */
export const OG_LOCALES: Record<Locale, string> = {
  uz: 'uz_UZ',
  'uz-cyrl': 'uz_UZ',
  ru: 'ru_RU',
  en: 'en_US',
}

/** Kasr ajratgich: uz/ru — vergul, en — nuqta. */
export const DECIMAL_SEPARATOR: Record<Locale, string> = {
  uz: ',',
  'uz-cyrl': ',',
  ru: ',',
  en: '.',
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** Qo'lda yozilgan tillar. O'zbek kirill matni lotindan yasaladi (`lib/cyrillic.ts`). */
export type WrittenLocale = Exclude<Locale, 'uz-cyrl'>
