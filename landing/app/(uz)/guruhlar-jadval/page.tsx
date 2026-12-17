import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('groups', 'uz')
}

export default function GroupsUzRoute() {
  return <ProblemPage page='groups' locale='uz' />
}
