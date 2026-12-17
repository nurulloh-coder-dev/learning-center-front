import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/HomePage'
import { buildPageMetadata } from '@/lib/seo'

export function generateMetadata(): Metadata {
  return buildPageMetadata('home', 'en')
}

export default function HomeEnRoute() {
  return <HomePage locale='en' />
}
