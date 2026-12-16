import type { Metadata } from 'next'
import { FaqPage } from '@/components/pages/FaqPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('faq', 'ru')
}

export default function FaqRuRoute() {
  return <FaqPage locale='ru' />
}
