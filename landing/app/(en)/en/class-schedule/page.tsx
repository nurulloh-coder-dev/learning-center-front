import type { Metadata } from 'next'
import { ProblemPage } from '@/components/pages/ProblemPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('groups', 'en')
}

export default function GroupsEnRoute() {
  return <ProblemPage page='groups' locale='en' />
}
