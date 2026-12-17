import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('leads', 'en')
}

export default function LeadsEnRoute() {
  return <ProblemPage page='leads' locale='en' />
}
