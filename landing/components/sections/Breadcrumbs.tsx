import { ChevronRight } from 'lucide-react'
import { PAGE_META } from '@/data/pages/meta'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { pagePath, type PageKey } from '@/lib/routes'

/** Ko'rinadigan "sahifa yo'li". Tuzilgan ma'lumotdagi `BreadcrumbList` bilan bir xil. */
export function Breadcrumbs({ page, locale }: { page: PageKey; locale: Locale }) {
  return (
    <nav aria-label={PAGE_UI[locale].breadcrumbLabel} className='text-xs font-medium text-neutral-500 dark:text-neutral-400'>
      <ol className='flex flex-wrap items-center gap-1.5'>
        <li>
          <a href={pagePath('home', locale)} className='hover:text-blue-600 dark:hover:text-blue-400'>
            {PAGE_META.home[locale].label}
          </a>
        </li>
        <li aria-hidden='true'>
          <ChevronRight className='h-3 w-3' />
        </li>
        <li aria-current='page' className='text-neutral-800 dark:text-neutral-200'>
          {PAGE_META[page][locale].label}
        </li>
      </ol>
    </nav>
  )
}
