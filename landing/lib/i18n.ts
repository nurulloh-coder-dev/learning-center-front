// Sayt tillari. Til URL'dan aniqlanadi (`/...` — uz, `/ru/...` — ru): Google
// har tilni alohida sahifa sifatida ko'rishi uchun. Ilgari til localStorage'da
// edi va qidiruv tizimi faqat o'zbekcha nusxani ko'rardi.
export const LOCALES = ['uz', 'ru'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'uz'

export const LOCALE_LABELS: Record<Locale, string> = {
  uz: "O'zbekcha",
  ru: 'Русский',
}

/** Open Graph `og:locale` qiymati. */
export const OG_LOCALES: Record<Locale, string> = {
  uz: 'uz_UZ',
  ru: 'ru_RU',
}
