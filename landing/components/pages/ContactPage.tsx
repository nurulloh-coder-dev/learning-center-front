import { ContactForm } from '@/components/landing/ContactForm'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHeader } from '@/components/sections/PageHeader'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { breadcrumbJsonLd } from '@/lib/seo'

export function ContactPage({ locale }: { locale: Locale }) {
  const ui = PAGE_UI[locale]

  return (
    <>
      <JsonLd data={breadcrumbJsonLd('contact', locale)} />
      <PageHeader page='contact' locale={locale} badge={ui.contactPageBadge} heading={ui.contactPageHeading} intro={ui.contactPageSubheading} />
      <section className='bg-white pb-20 dark:bg-black'>
        <div className='mx-auto max-w-2xl px-4 sm:px-6 lg:px-8'>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
