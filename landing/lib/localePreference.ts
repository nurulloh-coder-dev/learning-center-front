import { LOCALES, type Locale } from './i18n'
import { ROUTES } from './routes'

// Foydalanuvchi til almashtirgichda tanlagan til. Faqat shu tanlov bo'lsa
// bosh sahifa (`/`) o'sha tilga o'tkaziladi — birinchi tashrifda va botlarda
// hech qanday yo'naltirish yo'q, Google har URL'ni o'z tilida ko'radi.
export const LOCALE_STORAGE_KEY = 'alia-lang'

export function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Maxfiy rejim yoki bloklangan storage — tanlov eslab qolinmaydi, xolos.
  }
}

/**
 * Bosh sahifa `<body>` ining boshida bajariladigan skript matni: sahifa
 * chizilishidan oldin, React yuklanishini kutmasdan yo'naltiradi.
 */
export function savedLocaleRedirectScript(): string {
  const homes: Record<string, string> = {}
  for (const locale of LOCALES) if (locale !== 'uz') homes[locale] = ROUTES.home[locale]
  return `(function(){try{var h=${JSON.stringify(homes)};var l=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(l&&h[l])location.replace(h[l]+location.hash)}catch(e){}})()`
}
