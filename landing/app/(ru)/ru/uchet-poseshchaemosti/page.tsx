import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('attendance', 'ru')
}

export default function AttendanceRuRoute() {
  return <ProblemPage page='attendance' locale='ru' />
}
