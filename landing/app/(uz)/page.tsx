import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/HomePage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('home', 'uz')
}

export default function HomeUzRoute() {
  return <HomePage locale='uz' />
}
