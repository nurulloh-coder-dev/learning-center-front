import type { MetadataRoute } from 'next'
import { LOCALES } from '@/lib/i18n'
import { PAGE_KEYS, pagePath, type PageKey } from '@/lib/routes'
import { languageAlternates } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site'

// Statik eksport (output: 'export') uchun build vaqtida bir marta yoziladi.
export const dynamic = 'force-static'

const PRIORITY: Partial<Record<PageKey, number>> = { home: 1, features: 0.9, pricing: 0.9 }

/** Har sahifaning har til nusxasi alohida yozuv, hreflang muqobillari bilan. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return PAGE_KEYS.flatMap((key) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(pagePath(key, locale)),
      lastModified,
      changeFrequency: key === 'home' ? 'weekly' : 'monthly',
      priority: PRIORITY[key] ?? 0.8,
      alternates: { languages: languageAlternates(key) },
    })),
  )
}
