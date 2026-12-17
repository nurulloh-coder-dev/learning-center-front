import './globals.css'
import type { Metadata } from 'next'
import { fontVariables } from './fonts'
import { PAGE_UI } from '@/data/pages/ui'
import { HTML_LANG, LOCALES } from '@/lib/i18n'
import { pagePath } from '@/lib/routes'

// Ikki root layout (uz, ru) bor — umumiy 404 ularning hech biriga tayanmaydi.
// Caddy landing'da yo'q har qanday manzil uchun shu `404.html` ni beradi.
// Til noma'lum, shuning uchun barcha tillarda.
export const metadata: Metadata = {
  title: 'Sahifa topilmadi — ALIA | Страница не найдена',
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <html lang='uz-Latn' className={`h-full antialiased dark ${fontVariables}`}>
      <body className='flex min-h-full items-center justify-center bg-white px-4 font-sans text-neutral-900 dark:bg-black dark:text-neutral-100'>
        <main className='max-w-md space-y-8 py-24 text-center'>
          <p className='text-6xl font-black text-blue-600 dark:text-blue-400'>404</p>
          {LOCALES.map((locale) => (
            <div key={locale} lang={HTML_LANG[locale]} className='space-y-2'>
              <h1 className='text-2xl font-black'>{PAGE_UI[locale].notFoundTitle}</h1>
              <p className='text-sm text-neutral-600 dark:text-neutral-400'>{PAGE_UI[locale].notFoundText}</p>
              <a href={pagePath('home', locale)} className='inline-block text-sm font-bold text-blue-600 hover:underline dark:text-blue-400'>
                {PAGE_UI[locale].backHome}
              </a>
            </div>
          ))}
        </main>
      </body>
    </html>
  )
}
