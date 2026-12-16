import type { Locale } from '@/lib/i18n'
import type { ProblemPageKey } from '@/lib/routes'
import type { ProblemPageContent } from './types'
import { PROBLEMS_UZ } from './problems.uz'
import { PROBLEMS_RU } from './problems.ru'

export const PROBLEMS: Record<Locale, Record<ProblemPageKey, ProblemPageContent>> = {
  uz: PROBLEMS_UZ,
  ru: PROBLEMS_RU,
}
