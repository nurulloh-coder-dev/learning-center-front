import type { Metadata } from 'next'
import { TeamPage } from '@/components/pages/TeamPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('team', 'uz-cyrl')
}

export default function TeamUzCyrlRoute() {
  return <TeamPage locale='uz-cyrl' />
}
