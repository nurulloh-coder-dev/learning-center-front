import React from 'react'
import { fontVariables } from '@/app/fonts'
import { ThemeProvider } from '@/context/ThemeContext'
import { LanguageProvider } from '@/context/LanguageContext'
import { DemoModalProvider } from '@/context/DemoModalContext'
import { Navbar } from '@/components/landing/Navbar'
import { Footer } from '@/components/landing/Footer'
import { DemoModal } from '@/components/landing/DemoModal'
import { HTML_LANG, type Locale } from '@/lib/i18n'

/**
 * Har bir tildagi root layout'ning umumiy qismi. Har til o'z root layout'iga
 * ega (`app/(uz)`, `app/(uz-cyrl)`, `app/(ru)`, `app/(en)`), chunki `<html lang>` statik eksportda
 * build vaqtida yozilishi kerak — qidiruv tizimi sahifa tilini shundan biladi.
 */
export function SiteDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={HTML_LANG[locale]} className={`h-full antialiased dark ${fontVariables}`} suppressHydrationWarning>
      <body className='min-h-full flex flex-col bg-white text-neutral-900 dark:bg-black dark:text-neutral-100 font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden transition-colors duration-200'>
        <LanguageProvider language={locale}>
          <ThemeProvider>
            <DemoModalProvider>
              <Navbar />
              <main className='flex-1'>{children}</main>
              <Footer locale={locale} />
              <DemoModal />
            </DemoModalProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
