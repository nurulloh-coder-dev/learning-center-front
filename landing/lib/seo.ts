import type { Metadata } from 'next'
import { PAGE_META } from '@/data/pages/meta'
import type { FaqItem } from '@/types/landing'
import { LOCALES, OG_LOCALES, type Locale } from './i18n'
import { pagePath, type PageKey } from './routes'
import { SITE_NAME, SITE_URL, absoluteUrl } from './site'

const OG_IMAGE = { url: '/logo.png', width: 256, height: 256, alt: 'ALIA' }

/** Sahifaning boshqa tillardagi nusxalari — hreflang va sitemap uchun. */
export function languageAlternates(key: PageKey): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const locale of LOCALES) languages[locale] = absoluteUrl(pagePath(key, locale))
  // Til aniqlanmagan foydalanuvchi o'zbekcha nusxani ko'radi.
  languages['x-default'] = absoluteUrl(pagePath(key, 'uz'))
  return languages
}

/** Har bir sahifaning `generateMetadata` i shu yerdan: canonical, hreflang, OG va Twitter bir xil tuzilsin. */
export function buildPageMetadata(key: PageKey, locale: Locale): Metadata {
  const { title, description } = PAGE_META[key][locale]
  const url = absoluteUrl(pagePath(key, locale))

  return {
    // `absolute` — layout'dagi shablon qo'shimchasi bu yerda kerak emas, brend sarlavhaning o'zida bor.
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(key) },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((other) => other !== locale).map((other) => OG_LOCALES[other]),
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary', title, description, images: [OG_IMAGE.url] },
  }
}

type JsonLd = Record<string, unknown>

export function organizationJsonLd(locale: Locale): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    alternateName: 'A.L.I.A — Academic Lead & Intelligence Assistant',
    url: absoluteUrl(pagePath('home', locale)),
    logo: `${SITE_URL}/logo.png`,
    description: PAGE_META.home[locale].description,
  }
}

// Ilgari bu yerda soxta reyting (4.9, 350 ta baho) bor edi — Google buning
// uchun saytni jazolashi mumkin. Faqat haqiqiy ma'lumot yoziladi.
export function softwareApplicationJsonLd(locale: Locale): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    operatingSystem: 'Web',
    applicationCategory: 'BusinessApplication',
    inLanguage: locale,
    description: PAGE_META.home[locale].description,
    url: absoluteUrl(pagePath('home', locale)),
  }
}

/** FAQPage: javoblar sahifaning o'zida ham ko'rinishi shart (Google qoidasi). */
export function faqPageJsonLd(faqs: FaqItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function breadcrumbJsonLd(key: PageKey, locale: Locale): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: PAGE_META.home[locale].label,
        item: absoluteUrl(pagePath('home', locale)),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: PAGE_META[key][locale].label,
        item: absoluteUrl(pagePath(key, locale)),
      },
    ],
  }
}
