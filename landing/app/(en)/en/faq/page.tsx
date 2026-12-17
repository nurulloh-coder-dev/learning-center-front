import type { Metadata } from 'next'
import { FaqPage } from '@/components/pages/FaqPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('faq', 'en')
}

export default function FaqEnRoute() {
  return <FaqPage locale='en' />
}
