import type { Metadata } from 'next'
import { TeamPage } from '@/components/pages/TeamPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('team', 'ru')
}

export default function TeamRuRoute() {
  return <TeamPage locale='ru' />
}
