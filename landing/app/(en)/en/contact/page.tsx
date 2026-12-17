import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('contact', 'en')
}

export default function ContactEnRoute() {
  return <ContactPage locale='en' />
}
