import type { Locale } from '@/lib/i18n'
import { PROBLEM_PAGE_KEYS } from '@/lib/routes'
import { TRANSLATIONS } from '@/data/translations'
import { PAGE_META } from './meta'
import { PROBLEMS } from './problems'
import type { FaqTopic } from './types'

const GENERAL_LABEL: Record<Locale, string> = { uz: 'Umumiy', 'uz-cyrl': 'Умумий', ru: 'Общие', en: 'General' }

/**
 * Savollar sahifasidagi mavzular. Alohida matn yozilmaydi: umumiy savollar
 * va muammo sahifalaridagi savollar shu yerda yig'iladi — bir javob ikki
 * joyda ikki xil bo'lib qolmasin.
 */
export function getFaqTopics(locale: Locale): FaqTopic[] {
  return [
    { id: 'general', label: GENERAL_LABEL[locale], faqs: TRANSLATIONS[locale].faq.faqs },
    ...PROBLEM_PAGE_KEYS.map((key) => ({
      id: key,
      label: PAGE_META[key][locale].label,
      faqs: PROBLEMS[locale][key].faqs,
    })),
  ]
}
