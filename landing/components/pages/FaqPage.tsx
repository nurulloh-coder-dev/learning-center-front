import { JsonLd } from '@/components/seo/JsonLd'
import { FaqList } from '@/components/sections/FaqList'
import { PageHeader } from '@/components/sections/PageHeader'
import { SeeAllLink } from '@/components/sections/SeeAllLink'
import { getFaqTopics } from '@/data/pages/faqTopics'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { pagePath } from '@/lib/routes'
import { breadcrumbJsonLd, faqPageJsonLd } from '@/lib/seo'

/**
 * Mavzu "tablari" — bo'limlarga havola, yashiruvchi tab emas: barcha
 * javoblar sahifada ko'rinib turadi (FAQPage talabi) va JS kerak emas.
 */
export function FaqPage({ locale }: { locale: Locale }) {
  const ui = PAGE_UI[locale]
  const topics = getFaqTopics(locale)

  return (
    <>
      <JsonLd data={breadcrumbJsonLd('faq', locale)} />
      <JsonLd data={faqPageJsonLd(topics.flatMap((topic) => topic.faqs), locale)} />

      <PageHeader page='faq' locale={locale} badge={ui.faqPageBadge} heading={ui.faqPageHeading} intro={ui.faqPageSubheading} />

      <section className='bg-white pb-20 dark:bg-black'>
        <div className='mx-auto max-w-3xl px-4 sm:px-6 lg:px-8'>
          <nav aria-label={ui.faqTopicsLabel} className='sticky top-16 z-20 -mx-4 mb-10 overflow-x-auto bg-white/90 px-4 py-3 backdrop-blur-md dark:bg-black/90'>
            <ul className='flex gap-2'>
              {topics.map((topic) => (
                <li key={topic.id} className='shrink-0'>
                  <a
                    href={`#${topic.id}`}
                    className='inline-flex rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-sm font-semibold text-neutral-700 transition-colors hover:border-blue-600 hover:text-blue-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-blue-500 dark:hover:text-blue-400'
                  >
                    {topic.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className='space-y-12'>
            {topics.map((topic) => (
              <section key={topic.id} id={topic.id} className='scroll-mt-32 space-y-4'>
                <h2 className='text-2xl font-black tracking-tight text-neutral-900 dark:text-white'>{topic.label}</h2>
                <FaqList faqs={topic.faqs} />
              </section>
            ))}
          </div>

          <div className='mt-14 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center dark:border-neutral-800 dark:bg-neutral-950'>
            <p className='mb-3 text-lg font-bold text-neutral-900 dark:text-white'>{ui.faqStillHaveQuestion}</p>
            <SeeAllLink href={pagePath('contact', locale)} label={ui.askQuestion} />
          </div>
        </div>
      </section>
    </>
  )
}
