import type { Metadata, Viewport } from 'next'
import { SITE_NAME, SITE_URL } from './site'

// Ikkala root layout uchun umumiy. Sahifaga xos title/description/canonical —
// har sahifaning `generateMetadata` ida (`lib/seo.ts`).
export const siteViewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#07080e' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: 'ALIA', url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Education & Business Management Software',
  // Ilovaning manifesti (ildizdagi `public/app.webmanifest`, Caddy uzatadi): saytdan
  // "O'rnatish" bosilsa ham ilova — /login — o'rnatiladi, landing emas.
  manifest: '/app.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}
