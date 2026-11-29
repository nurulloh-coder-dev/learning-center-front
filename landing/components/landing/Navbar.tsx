'use client'

import React, { useCallback, useState } from 'react'
import Image from 'next/image'
import { Menu, ArrowRight, LogIn } from 'lucide-react'
import { useDemoModal } from '@/context/DemoModalContext'
import { useLanguage } from '@/context/LanguageContext'
import { TRANSLATIONS } from '@/data/translations'
import { PRICING_TRANSLATIONS } from '@/data/pricing'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LanguageSelector } from '@/components/ui/LanguageSelector'
import { MobileNavDrawer, type NavLink } from './MobileNavDrawer'

const LINK_CLASSES =
  'px-2 xl:px-3 py-1.5 rounded-md hover:text-blue-600 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all whitespace-nowrap'

/**
 * To'liq menyu 960px dan: telefondagi Chrome "Desktop site" rejimi ~980px
 * kenglik beradi — ilgari chegara 1024px edi va u yerda ham ☰ chiqardi.
 * 960–1280px oralig'ida joy tor: "Kirish" faqat ikonka, oraliqlar kichik.
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { openDemoModal } = useDemoModal()
  const { language } = useLanguage()
  const t = TRANSLATIONS[language].nav
  const pricingLabel = PRICING_TRANSLATIONS[language].nav
  const closeMenu = useCallback(() => setMobileMenuOpen(false), [])

  const links: NavLink[] = [
    { href: '#comparison', label: t.whyUs },
    { href: '#features', label: t.modules },
    { href: '#tour', label: t.tour },
    { href: '#team', label: t.team },
    { href: '#pricing', label: pricingLabel },
    { href: '#faq', label: t.faq },
  ]

  return (
    <>
      <header className='fixed top-0 left-0 right-0 z-50 border-b border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-black/90 backdrop-blur-md transition-colors duration-200'>
        <nav className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3.5'>
          <a href='#' className='flex items-center gap-2.5 group shrink-0'>
            <Image src='/logo.png' alt='' width={32} height={32} className='h-8 w-8' priority />
            <span className='text-xl font-black tracking-wider text-black dark:text-white uppercase group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
              A.L.I.A
            </span>
            <span className='hidden xl:inline-block rounded-full bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 text-[10px] font-bold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900 tracking-wider uppercase'>
              ERP &amp; CRM
            </span>
          </a>

          {/* Kompyuter: havolalar */}
          <div className='hidden min-[960px]:flex flex-1 justify-center items-center gap-0.5 xl:gap-2 text-xs xl:text-sm font-semibold text-neutral-600 dark:text-neutral-400'>
            {links.map((link) => (
              <a key={link.href} href={link.href} className={LINK_CLASSES}>
                {link.label}
              </a>
            ))}
          </div>

          {/* Kompyuter: til, tema, kirish, demo */}
          <div className='hidden min-[960px]:flex items-center gap-2 xl:gap-3 shrink-0'>
            <LanguageSelector />
            <ThemeToggle />

            <div className='h-4 w-[1px] bg-neutral-200 dark:bg-neutral-800 mx-0.5' />

            {/* Ilova shu domenda: alia.uz/login (bitta server, Caddy ajratadi) */}
            <a
              href='/login'
              aria-label={t.login}
              className='flex items-center gap-1.5 text-xs xl:text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer px-2.5 py-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 whitespace-nowrap justify-center'
            >
              <LogIn className='h-3.5 w-3.5 text-neutral-500 dark:text-neutral-400' />
              <span className='hidden xl:inline'>{t.login}</span>
            </a>

            <button
              onClick={openDemoModal}
              className='inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 px-3.5 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm font-semibold text-white transition-all active:scale-95 cursor-pointer whitespace-nowrap shadow-xs'
            >
              <span>{t.bookDemo}</span>
              <ArrowRight className='h-3.5 w-3.5' />
            </button>
          </div>

          {/* Telefon: til, tema, menyu */}
          <div className='flex items-center gap-2 min-[960px]:hidden shrink-0'>
            <LanguageSelector />
            <ThemeToggle />
            <button
              type='button'
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label={t.openMenu}
              className='text-neutral-800 dark:text-neutral-200 p-2 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 cursor-pointer transition-colors active:scale-95'
            >
              <Menu className='h-5 w-5' />
            </button>
          </div>
        </nav>
      </header>

      {mobileMenuOpen && (
        <MobileNavDrawer
          links={[...links, { href: '#contact', label: t.contact }]}
          loginLabel={t.login}
          demoLabel={t.bookDemo}
          closeLabel={t.closeMenu}
          onClose={closeMenu}
          onDemo={openDemoModal}
        />
      )}
    </>
  )
}
