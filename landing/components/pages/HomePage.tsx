import { HeroSection } from '@/components/landing/HeroSection'
import { ComparisonSection } from '@/components/landing/ComparisonSection'
import { PlatformTourSection } from '@/components/landing/PlatformTourSection'
import { CtaSection } from '@/components/landing/CtaSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { SavedLocaleRedirect } from '@/components/seo/SavedLocaleRedirect'
import { FaqList } from '@/components/sections/FaqList'
import { PricingPreview } from '@/components/sections/PricingPreview'
import { ProblemLinks } from '@/components/sections/ProblemLinks'
import { SectionHeading } from '@/components/sections/SectionHeading'
import { SeeAllLink } from '@/components/sections/SeeAllLink'
import { TeamPreview } from '@/components/sections/TeamPreview'
import { TRANSLATIONS } from '@/data/translations'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { pagePath } from '@/lib/routes'
import { faqPageJsonLd, organizationJsonLd, softwareApplicationJsonLd } from '@/lib/seo'

const HOME_FAQ_COUNT = 4

/**
 * Bosh sahifa — har bo'limdan qisqa ko'rinish va "Barchasi →" havolasi.
 * Bo'lim id'lari (#features, #tour, #team, #pricing, #faq, #contact) eski
 * havolalar ishlashda davom etishi uchun saqlangan.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const ui = PAGE_UI[locale]
  const faqs = TRANSLATIONS[locale].faq.faqs.slice(0, HOME_FAQ_COUNT)

  return (
    <>
      {/* Faqat `/`: boshqa tilni tanlagan foydalanuvchi qaytib kelsa — o'z tiliga. */}
      {locale === 'uz' && <SavedLocaleRedirect />}
      <JsonLd data={organizationJsonLd(locale)} />
      <JsonLd data={softwareApplicationJsonLd(locale)} />
      <JsonLd data={faqPageJsonLd(faqs, locale)} />

      <HeroSection locale={locale} />
      <ComparisonSection locale={locale} />

      <section id='features' className='scroll-mt-20 border-y border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-neutral-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <SectionHeading heading={ui.solutionsHeading} subheading={ui.solutionsSubheading} />
          <ProblemLinks locale={locale} />
          <div className='mt-8 text-center'>
            <SeeAllLink href={pagePath('features', locale)} label={ui.allFeatures} />
          </div>
        </div>
      </section>

      <PlatformTourSection />
      <TeamPreview locale={locale} />
      <PricingPreview locale={locale} />

      <section id='faq' className='scroll-mt-20 bg-white py-20 dark:bg-black'>
        <div className='mx-auto max-w-3xl px-4 sm:px-6 lg:px-8'>
          <SectionHeading heading={ui.faqPreviewHeading} />
          <FaqList faqs={faqs} openFirst />
          <div className='mt-8 text-center'>
            <SeeAllLink href={pagePath('faq', locale)} label={ui.allQuestions} />
          </div>
        </div>
      </section>

      <CtaSection locale={locale} id='contact' />
    </>
  )
}
