import { FeatureModulesSection } from '@/components/landing/FeatureModulesSection'
import { PlatformTourSection } from '@/components/landing/PlatformTourSection'
import { CtaSection } from '@/components/landing/CtaSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHeader } from '@/components/sections/PageHeader'
import { ProblemLinks } from '@/components/sections/ProblemLinks'
import { SectionHeading } from '@/components/sections/SectionHeading'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { breadcrumbJsonLd } from '@/lib/seo'

export function FeaturesPage({ locale }: { locale: Locale }) {
  const ui = PAGE_UI[locale]

  return (
    <>
      <JsonLd data={breadcrumbJsonLd('features', locale)} />
      <PageHeader page='features' locale={locale} badge={ui.featuresBadge} heading={ui.featuresHeading} intro={ui.featuresSubheading} />
      <FeatureModulesSection />
      <PlatformTourSection />
      <section className='border-t border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <SectionHeading heading={ui.solutionsHeading} subheading={ui.solutionsSubheading} />
          <ProblemLinks locale={locale} />
        </div>
      </section>
      <CtaSection locale={locale} />
    </>
  )
}
