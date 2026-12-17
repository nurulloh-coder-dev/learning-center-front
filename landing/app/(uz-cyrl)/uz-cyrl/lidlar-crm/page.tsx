import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('leads', 'uz-cyrl')
}

export default function LeadsUzCyrlRoute() {
  return <ProblemPage page='leads' locale='uz-cyrl' />
}
