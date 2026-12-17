import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/HomePage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('home', 'uz-cyrl')
}

export default function HomeUzCyrlRoute() {
  return <HomePage locale='uz-cyrl' />
}
