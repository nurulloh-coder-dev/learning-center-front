import { PAGE_META } from '@/data/pages/meta'
import type { Locale } from './i18n'
import { PROBLEM_PAGE_KEYS, pagePath, type PageKey } from './routes'

export interface NavItem {
  key: PageKey
  href: string
  label: string
}

function item(key: PageKey, locale: Locale): NavItem {
  return { key, href: pagePath(key, locale), label: PAGE_META[key][locale].label }
}

/** Menyu: asosiy sahifalar; "Yechimlar" ostida — muammo sahifalari. */
export function getNavigation(locale: Locale) {
  return {
    features: item('features', locale),
    solutions: PROBLEM_PAGE_KEYS.map((key) => item(key, locale)),
    rest: (['pricing', 'faq', 'team', 'contact'] as const).map((key) => item(key, locale)),
  }
}
