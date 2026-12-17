import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('payments', 'uz-cyrl')
}

export default function PaymentsUzCyrlRoute() {
  return <ProblemPage page='payments' locale='uz-cyrl' />
}
