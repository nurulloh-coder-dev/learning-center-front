import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('leads', 'ru')
}

export default function LeadsRuRoute() {
  return <ProblemPage page='leads' locale='ru' />
}
