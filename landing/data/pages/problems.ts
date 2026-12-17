import type { Locale } from '@/lib/i18n'
import { cyrillicDeep } from '@/lib/cyrillic'
import type { ProblemPageKey } from '@/lib/routes'
import type { ProblemPageContent } from './types'
import { PROBLEMS_UZ } from './problems.uz'
import { PROBLEMS_RU } from './problems.ru'
import { PROBLEMS_EN } from './problems.en'

export const PROBLEMS: Record<Locale, Record<ProblemPageKey, ProblemPageContent>> = {
  uz: PROBLEMS_UZ,
  'uz-cyrl': cyrillicDeep(PROBLEMS_UZ),
  ru: PROBLEMS_RU,
  en: PROBLEMS_EN,
}
