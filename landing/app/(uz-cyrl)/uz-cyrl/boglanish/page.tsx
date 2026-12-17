import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('contact', 'uz-cyrl')
}

export default function ContactUzCyrlRoute() {
  return <ContactPage locale='uz-cyrl' />
}
