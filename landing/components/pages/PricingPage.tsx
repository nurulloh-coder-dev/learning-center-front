import { PricingSection } from '@/components/landing/PricingSection'
import { ComparisonSection } from '@/components/landing/ComparisonSection'
import { CtaSection } from '@/components/landing/CtaSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHeader } from '@/components/sections/PageHeader'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { breadcrumbJsonLd } from '@/lib/seo'

export function PricingPage({ locale }: { locale: Locale }) {
  const ui = PAGE_UI[locale]

  return (
    <>
      <JsonLd data={breadcrumbJsonLd('pricing', locale)} />
      <PageHeader page='pricing' locale={locale} badge={ui.pricingPageBadge} heading={ui.pricingPageHeading} intro={ui.pricingPageSubheading} />
      <PricingSection />
      <ComparisonSection locale={locale} />
      <CtaSection locale={locale} />
    </>
  )
}
