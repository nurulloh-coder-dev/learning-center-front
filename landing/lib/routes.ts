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

export const ROUTES: Record<PageKey, Record<Locale, string>> = {
  home: { uz: '/', ru: '/ru' },
  features: { uz: '/imkoniyatlar', ru: '/ru/vozmozhnosti' },
  attendance: { uz: '/davomat-dasturi', ru: '/ru/uchet-poseshchaemosti' },
  payments: { uz: '/tolov-nazorati', ru: '/ru/kontrol-oplat' },
  leads: { uz: '/lidlar-crm', ru: '/ru/crm-dlya-uchebnogo-centra' },
  groups: { uz: '/guruhlar-jadval', ru: '/ru/raspisanie-grupp' },
  pricing: { uz: '/narxlar', ru: '/ru/ceny' },
  faq: { uz: '/savollar', ru: '/ru/voprosy' },
  team: { uz: '/jamoa', ru: '/ru/komanda' },
  contact: { uz: '/boglanish', ru: '/ru/kontakty' },
}

export function pagePath(key: PageKey, locale: Locale): string {
  return ROUTES[key][locale]
}

/** Bosh sahifadagi bo'limga havola (`/#faq`, `/ru#faq`). */
export function homeSectionPath(locale: Locale, sectionId: string): string {
  return `${locale === 'uz' ? '/' : ROUTES.home.ru}#${sectionId}`
}

/** Joriy manzil qaysi sahifa ekanini topadi — til almashtirgich shu sahifaning boshqa tildagi nusxasiga o'tkazadi. */
export function findPageByPath(pathname: string): PageKey | null {
  const normalized = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  for (const key of PAGE_KEYS) {
    const paths = ROUTES[key]
    if (paths.uz === normalized || paths.ru === normalized) return key
  }
  return null
}
