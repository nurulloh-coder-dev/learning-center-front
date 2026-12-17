import { PRICING_TRANSLATIONS } from '@/data/pricing'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { formatSum, PRICING_PLANS } from '@/lib/pricing'
import { pagePath } from '@/lib/routes'
import { SectionHeading } from './SectionHeading'
import { SeeAllLink } from './SeeAllLink'

/** Bosh sahifadagi qisqa narxlar: oylik narx (chegirmasiz). Kalkulyator — narxlar sahifasida. */
export function PricingPreview({ locale }: { locale: Locale }) {
  const ui = PAGE_UI[locale]
  const t = PRICING_TRANSLATIONS[locale]

  return (
    <section id='pricing' className='scroll-mt-20 border-y border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-neutral-950'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <SectionHeading heading={ui.pricingPreviewHeading} subheading={ui.pricingPreviewSubheading} />
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {PRICING_PLANS.map((plan) => (
            <div key={plan.id} className='rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900'>
              <h3 className='text-lg font-bold text-neutral-900 dark:text-white'>{plan.name}</h3>
              <p className='mt-1 text-sm text-neutral-500'>{t.students(plan.students)}</p>
              <p className='mt-4 flex items-baseline gap-1.5'>
                <span className='text-2xl font-black tracking-tight text-neutral-900 dark:text-white'>{formatSum(plan.monthlyPrice)}</span>
                <span className='text-sm text-neutral-500'>{t.perMonth}</span>
              </p>
            </div>
          ))}
        </div>
        <div className='mt-8 flex flex-col items-center gap-3 text-center'>
          <span className='inline-flex rounded-full bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white'>{t.freeMonth}</span>
          <SeeAllLink href={pagePath('pricing', locale)} label={ui.allPlans} />
        </div>
      </div>
    </section>
  )
}
