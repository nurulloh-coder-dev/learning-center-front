import type { Metadata } from 'next'
import { FeaturesPage } from '@/components/pages/FeaturesPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('features', 'uz')
}

export default function FeaturesUzRoute() {
  return <FeaturesPage locale='uz' />
}
