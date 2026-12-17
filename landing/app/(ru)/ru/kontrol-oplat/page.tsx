import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('payments', 'ru')
}

export default function PaymentsRuRoute() {
  return <ProblemPage page='payments' locale='ru' />
}
