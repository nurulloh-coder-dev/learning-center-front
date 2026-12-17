import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('groups', 'ru')
}

export default function GroupsRuRoute() {
  return <ProblemPage page='groups' locale='ru' />
}
