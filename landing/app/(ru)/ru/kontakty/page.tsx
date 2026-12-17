import type { Metadata } from 'next'
import { ContactPage } from '@/components/pages/ContactPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('contact', 'ru')
}

export default function ContactRuRoute() {
  return <ContactPage locale='ru' />
}
