import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('payments', 'en')
}

export default function PaymentsEnRoute() {
  return <ProblemPage page='payments' locale='en' />
}
