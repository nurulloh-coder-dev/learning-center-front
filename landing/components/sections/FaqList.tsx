import { ChevronDown } from 'lucide-react'
import type { FaqItem } from '@/types/landing'

/**
 * Savol-javoblar `<details>` bilan: JS'siz ochiladi va javob matni HTML'da
 * doim bor — `FAQPage` tuzilgan ma'lumoti talab qilganidek sahifada ko'rinadi.
 */
export function FaqList({ faqs, openFirst = false }: { faqs: FaqItem[]; openFirst?: boolean }) {
  return (
    <div className='space-y-3'>
      {faqs.map((faq, index) => (
        <details
          key={faq.q}
          open={openFirst && index === 0}
          className='group rounded-xl border border-neutral-200 bg-white transition-colors open:border-blue-600 dark:border-neutral-800 dark:bg-neutral-950 dark:open:border-blue-600'
        >
          <summary className='flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-neutral-900 dark:text-white sm:px-6 [&::-webkit-details-marker]:hidden'>
            <h3 className='leading-snug'>{faq.q}</h3>
            <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-neutral-500 transition-colors group-open:bg-blue-600 group-open:text-white dark:bg-neutral-900 dark:text-neutral-400'>
              <ChevronDown className='h-4 w-4 transition-transform group-open:rotate-180' aria-hidden='true' />
            </span>
          </summary>
          <p className='mx-5 border-t border-neutral-200 pt-4 pb-5 text-sm leading-relaxed text-neutral-600 dark:border-neutral-800 dark:text-neutral-400 sm:mx-6'>
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  )
}
