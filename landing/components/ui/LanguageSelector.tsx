'use client'

import React, { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ChevronDown, Globe } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { TRANSLATIONS } from '@/data/translations'
import { HTML_LANG, LOCALES, LOCALE_LABELS, LOCALE_SHORT_LABELS } from '@/lib/i18n'
import { saveLocale } from '@/lib/localePreference'
import { findPageByPath, pagePath } from '@/lib/routes'

/**
 * Til almashtirish — oddiy havola: shu sahifaning boshqa tildagi manzili.
 * Havola bo'lgani uchun qidiruv roboti ham boshqa tillarni topadi. Bosilganda
 * tanlov saqlanadi — keyin `/` ga qaytsa, o'sha tilga o'tkaziladi.
 */
export function LanguageSelector() {
  const { language } = useLanguage()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const page = findPageByPath(pathname) ?? 'home'

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && event.target instanceof Node && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className='relative inline-block text-left shrink-0' ref={dropdownRef}>
      <button
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className='flex items-center gap-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-2.5 py-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all cursor-pointer whitespace-nowrap'
        aria-label={TRANSLATIONS[language].nav.language}
      >
        <Globe className='h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0' />
        <span className='font-bold tracking-wider text-[11px] shrink-0'>{LOCALE_SHORT_LABELS[language]}</span>
        <ChevronDown className={`h-3 w-3 text-neutral-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''}`} />
      </button>

      {isOpen && (
        <div className='absolute right-0 mt-2 w-36 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-xl z-50 p-1 animate-in fade-in zoom-in-95 duration-150'>
          {LOCALES.map((code) => {
            const isSelected = code === language
            return (
              <a
                key={code}
                href={pagePath(page, code)}
                hrefLang={HTML_LANG[code]}
                lang={HTML_LANG[code]}
                onClick={() => saveLocale(code)}
                aria-current={isSelected ? 'true' : undefined}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-md font-medium transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900'
                }`}
              >
                <span>{LOCALE_LABELS[code]}</span>
                <span className={`text-[10px] font-semibold shrink-0 ${isSelected ? 'text-blue-200' : 'text-neutral-400'}`}>
                  {LOCALE_SHORT_LABELS[code]}
                </span>
              </a>
            )
          })}
        </div>
      )}
    </div>
  )
}
