import type { Metadata } from 'next'
import { FeaturesPage } from '@/components/pages/FeaturesPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('features', 'en')
}

export default function FeaturesEnRoute() {
  return <FeaturesPage locale='en' />
}
