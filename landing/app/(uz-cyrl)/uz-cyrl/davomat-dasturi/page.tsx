import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('attendance', 'uz-cyrl')
}

export default function AttendanceUzCyrlRoute() {
  return <ProblemPage page='attendance' locale='uz-cyrl' />
}
