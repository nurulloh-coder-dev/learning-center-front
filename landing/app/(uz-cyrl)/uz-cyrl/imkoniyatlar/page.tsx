import type { Metadata } from 'next'
import { FeaturesPage } from '@/components/pages/FeaturesPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('features', 'uz-cyrl')
}

export default function FeaturesUzCyrlRoute() {
  return <FeaturesPage locale='uz-cyrl' />
}
