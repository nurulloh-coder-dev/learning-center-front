import type { Metadata } from 'next'
import { TeamPage } from '@/components/pages/TeamPage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('team', 'en')
}

export default function TeamEnRoute() {
  return <TeamPage locale='en' />
}
