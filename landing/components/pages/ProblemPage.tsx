import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { CtaSection } from '@/components/landing/CtaSection'
import { TourMockup } from '@/components/landing/TourMockups'
import { JsonLd } from '@/components/seo/JsonLd'
import { FaqList } from '@/components/sections/FaqList'
import { PageHeader } from '@/components/sections/PageHeader'
import { ProblemLinks } from '@/components/sections/ProblemLinks'
import { SectionHeading } from '@/components/sections/SectionHeading'
import { SeeAllLink } from '@/components/sections/SeeAllLink'
import { DemoButton } from '@/components/ui/DemoButton'
import { TRANSLATIONS } from '@/data/translations'
import { PROBLEMS } from '@/data/pages/problems'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { pagePath, type ProblemPageKey } from '@/lib/routes'
import { breadcrumbJsonLd, faqPageJsonLd } from '@/lib/seo'

// Har muammo sahifasida ilovaning shu bo'limini takrorlovchi namuna ekran.
const MOCKUP_TAB: Record<ProblemPageKey, string> = {
  attendance: 'attendance',
  payments: 'payments',
  leads: 'crm',
  groups: 'groups',
}

/** Muammo sahifasi: H1 — muammo, 3 foyda, namuna ekran, batafsil matn, FAQ va boshqa yechimlarga havolalar. */
export function ProblemPage({ page, locale }: { page: ProblemPageKey; locale: Locale }) {
  const content = PROBLEMS[locale][page]
  const ui = PAGE_UI[locale]

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page, locale)} />
      <JsonLd data={faqPageJsonLd(content.faqs, locale)} />

      <PageHeader page={page} locale={locale} badge={content.badge} heading={content.h1} intro={content.intro}>
        <div className='pt-2'>
          <DemoButton className='group inline-flex cursor-pointer items-center gap-2.5 rounded-md bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-xs transition-all hover:bg-blue-700 active:scale-95'>
            {ui.freeDemo}
            <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
          </DemoButton>
        </div>
      </PageHeader>

      <section className='bg-white pb-16 dark:bg-black'>
        <div className='mx-auto max-w-5xl px-4 sm:px-6 lg:px-8'>
          {/* Namuna ekran HTML'da chizilgan — rasm emas, shuning uchun alt o'rnida role="img" va aria-label. */}
          <figure className='rounded-2xl border border-neutral-800 bg-neutral-900 p-5 text-white shadow-2xl dark:bg-black sm:p-6'>
            <div role='img' aria-label={content.mockupAlt}>
              <TourMockup tab={MOCKUP_TAB[page]} mock={TRANSLATIONS[locale].tour.mock} />
            </div>
            <figcaption aria-hidden='true' className='mt-4 border-t border-neutral-800 pt-3 text-xs text-neutral-400'>{content.mockupAlt}</figcaption>
          </figure>
        </div>
      </section>

      <section className='border-y border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <SectionHeading heading={content.benefitsHeading} />
          <div className='grid gap-4 md:grid-cols-3'>
            {content.benefits.map((benefit) => (
              <div key={benefit.title} className='rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900'>
                <CheckCircle2 className='h-6 w-6 text-blue-600 dark:text-blue-400' aria-hidden='true' />
                <h3 className='mt-3 text-lg font-bold text-neutral-900 dark:text-white'>{benefit.title}</h3>
                <p className='mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400'>{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <article className='bg-white py-16 dark:bg-black'>
        <div className='mx-auto max-w-3xl space-y-10 px-4 sm:px-6 lg:px-8'>
          {content.sections.map((section) => (
            <section key={section.heading} className='space-y-4'>
              <h2 className='text-2xl font-black tracking-tight text-neutral-900 dark:text-white sm:text-3xl'>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className='text-base leading-relaxed text-neutral-700 dark:text-neutral-300'>
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>

      <section className='border-t border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950'>
        <div className='mx-auto max-w-3xl px-4 sm:px-6 lg:px-8'>
          <SectionHeading heading={ui.faqHeading} />
          <FaqList faqs={content.faqs} openFirst />
        </div>
      </section>

      <section className='bg-white py-16 dark:bg-black'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <SectionHeading heading={ui.relatedHeading} />
          <ProblemLinks locale={locale} exclude={page} />
          <div className='mt-8 text-center'>
            <SeeAllLink href={pagePath('features', locale)} label={ui.allFeatures} />
          </div>
        </div>
      </section>

      <CtaSection locale={locale} />
    </>
  )
}
