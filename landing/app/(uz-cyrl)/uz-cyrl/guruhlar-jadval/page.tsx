import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('groups', 'uz-cyrl')
}

export default function GroupsUzCyrlRoute() {
  return <ProblemPage page='groups' locale='uz-cyrl' />
}
