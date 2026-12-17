'use client'

import React, { createContext, useContext } from 'react'
import type { Locale } from '@/lib/i18n'

interface LanguageContextType {
  language: Locale
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

/**
 * Til URL'dan keladi (layout beradi) va sahifa ichida o'zgarmaydi: boshqa
 * tilga o'tish — boshqa manzilga o'tish. Shuning uchun `setLanguage` yo'q.
 */
export function LanguageProvider({ language, children }: { language: Locale; children: React.ReactNode }) {
  return <LanguageContext.Provider value={{ language }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
