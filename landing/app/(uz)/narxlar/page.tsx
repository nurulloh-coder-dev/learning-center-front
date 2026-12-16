import type { Metadata } from 'next'
import { PricingPage } from '@/components/pages/PricingPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('pricing', 'uz')
}

export default function PricingUzRoute() {
  return <PricingPage locale='uz' />
}
