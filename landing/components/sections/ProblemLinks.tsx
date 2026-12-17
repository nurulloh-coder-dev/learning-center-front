import type { ComponentType } from 'react'
import { ArrowRight, CalendarDays, ClipboardCheck, CreditCard, PhoneCall } from 'lucide-react'
import { PROBLEMS } from '@/data/pages/problems'
import type { Locale } from '@/lib/i18n'
import { PROBLEM_PAGE_KEYS, pagePath, type ProblemPageKey } from '@/lib/routes'

const ICONS: Record<ProblemPageKey, ComponentType<{ className?: string }>> = {
  attendance: ClipboardCheck,
  payments: CreditCard,
  leads: PhoneCall,
  groups: CalendarDays,
}

interface ProblemLinksProps {
  locale: Locale
  /** Joriy muammo sahifasi — o'ziga havola berilmaydi. */
  exclude?: ProblemPageKey
}

/** Muammo sahifalariga kartalar: bosh sahifada va har muammo sahifasi oxirida (ichki havolalar). */
export function ProblemLinks({ locale, exclude }: ProblemLinksProps) {
  const keys = PROBLEM_PAGE_KEYS.filter((key) => key !== exclude)

  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${keys.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {keys.map((key) => {
        const content = PROBLEMS[locale][key]
        const Icon = ICONS[key]
        return (
          <a
            key={key}
            href={pagePath(key, locale)}
            className='group flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-blue-600 hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-blue-600'
          >
            <span className='inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:border-neutral-800 dark:bg-neutral-900 dark:text-blue-400'>
              <Icon className='h-5 w-5' />
            </span>
            <span className='mt-4 text-lg font-bold text-neutral-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400'>
              {content.cardTitle}
            </span>
            <span className='mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>{content.cardText}</span>
            <ArrowRight className='mt-4 h-4 w-4 text-blue-600 transition-transform group-hover:translate-x-1 dark:text-blue-400' aria-hidden='true' />
          </a>
        )
      })}
    </div>
  )
}
