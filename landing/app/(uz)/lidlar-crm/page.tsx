import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('leads', 'uz')
}

export default function LeadsUzRoute() {
  return <ProblemPage page='leads' locale='uz' />
}
