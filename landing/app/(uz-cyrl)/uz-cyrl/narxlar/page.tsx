import type { Metadata } from 'next'
import { PricingPage } from '@/components/pages/PricingPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('pricing', 'uz-cyrl')
}

export default function PricingUzCyrlRoute() {
  return <PricingPage locale='uz-cyrl' />
}
