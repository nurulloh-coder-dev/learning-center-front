import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('attendance', 'en')
}

export default function AttendanceEnRoute() {
  return <ProblemPage page='attendance' locale='en' />
}
