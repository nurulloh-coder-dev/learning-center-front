import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('payments', 'uz')
}

export default function PaymentsUzRoute() {
  return <ProblemPage page='payments' locale='uz' />
}
