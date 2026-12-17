import { TeamSection } from '@/components/landing/TeamSection'
import { CtaSection } from '@/components/landing/CtaSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/sections/Breadcrumbs'
import type { Locale } from '@/lib/i18n'
import { breadcrumbJsonLd } from '@/lib/seo'

export function TeamPage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('team', locale)} />
      <div className='mx-auto flex max-w-7xl justify-center px-4 pt-24 sm:px-6 lg:px-8'>
        <Breadcrumbs page='team' locale={locale} />
      </div>
      <TeamSection locale={locale} headingLevel='h1' />
      <CtaSection locale={locale} />
    </>
  )
}
