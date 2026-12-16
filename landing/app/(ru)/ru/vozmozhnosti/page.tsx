import type { Metadata } from 'next'
import { FeaturesPage } from '@/components/pages/FeaturesPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('features', 'ru')
}

export default function FeaturesRuRoute() {
  return <FeaturesPage locale='ru' />
}
