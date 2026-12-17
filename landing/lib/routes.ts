import type { Locale } from './i18n'

/**
 * Saytning barcha sahifalari va ularning har tildagi manzili.
 *
 * Yagona manba: menyu, footer, til almashtirgich, canonical/hreflang va
 * sitemap shu jadvaldan o'qiydi — yangi sahifa qo'shilsa faqat shu yerga
 * va `app/` ga yoziladi. Manzillar qidiriladigan so'zlar bilan ataylab
 * tanlangan ("davomat dasturi", "crm для учебного центра").
 */
export const PAGE_KEYS = [
  'home',
  'features',
  'attendance',
  'payments',
  'leads',
  'groups',
  'pricing',
  'faq',
  'team',
  'contact',
] as const

export type PageKey = (typeof PAGE_KEYS)[number]

/** Muammo sahifalari — bir xil tuzilishda, bir-biriga ichki havola beradi. */
export const PROBLEM_PAGE_KEYS = ['attendance', 'payments', 'leads', 'groups'] as const

export type ProblemPageKey = (typeof PROBLEM_PAGE_KEYS)[number]

// Kirill nusxa lotin slug'ini saqlaydi — o'zbekcha qidiruv so'zi bir xil.
export const ROUTES: Record<PageKey, Record<Locale, string>> = {
  home: { uz: '/', 'uz-cyrl': '/uz-cyrl', ru: '/ru', en: '/en' },
  features: { uz: '/imkoniyatlar', 'uz-cyrl': '/uz-cyrl/imkoniyatlar', ru: '/ru/vozmozhnosti', en: '/en/features' },
  attendance: { uz: '/davomat-dasturi', 'uz-cyrl': '/uz-cyrl/davomat-dasturi', ru: '/ru/uchet-poseshchaemosti', en: '/en/attendance-software' },
  payments: { uz: '/tolov-nazorati', 'uz-cyrl': '/uz-cyrl/tolov-nazorati', ru: '/ru/kontrol-oplat', en: '/en/payment-tracking' },
  leads: { uz: '/lidlar-crm', 'uz-cyrl': '/uz-cyrl/lidlar-crm', ru: '/ru/crm-dlya-uchebnogo-centra', en: '/en/crm-for-learning-centers' },
  groups: { uz: '/guruhlar-jadval', 'uz-cyrl': '/uz-cyrl/guruhlar-jadval', ru: '/ru/raspisanie-grupp', en: '/en/class-schedule' },
  pricing: { uz: '/narxlar', 'uz-cyrl': '/uz-cyrl/narxlar', ru: '/ru/ceny', en: '/en/pricing' },
  faq: { uz: '/savollar', 'uz-cyrl': '/uz-cyrl/savollar', ru: '/ru/voprosy', en: '/en/faq' },
  team: { uz: '/jamoa', 'uz-cyrl': '/uz-cyrl/jamoa', ru: '/ru/komanda', en: '/en/team' },
  contact: { uz: '/boglanish', 'uz-cyrl': '/uz-cyrl/boglanish', ru: '/ru/kontakty', en: '/en/contact' },
}

export function pagePath(key: PageKey, locale: Locale): string {
  return ROUTES[key][locale]
}

/** Bosh sahifadagi bo'limga havola (`/#faq`, `/ru#faq`). */
export function homeSectionPath(locale: Locale, sectionId: string): string {
  return `${ROUTES.home[locale]}#${sectionId}`
}

/** Joriy manzil qaysi sahifa ekanini topadi — til almashtirgich shu sahifaning boshqa tildagi nusxasiga o'tkazadi. */
export function findPageByPath(pathname: string): PageKey | null {
  const normalized = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  for (const key of PAGE_KEYS) {
    if (Object.values(ROUTES[key]).includes(normalized)) return key
  }
  return null
}
