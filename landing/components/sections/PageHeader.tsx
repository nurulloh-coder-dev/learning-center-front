import React from 'react'
import type { Locale } from '@/lib/i18n'
import type { PageKey } from '@/lib/routes'
import { Breadcrumbs } from './Breadcrumbs'

interface PageHeaderProps {
  page: PageKey
  locale: Locale
  badge: string
  heading: string
  intro: string
  children?: React.ReactNode
}

/** Ichki sahifalarning boshi: sahifa yo'li, H1 va qisqa kirish. Animatsiyasiz — LCP matni darhol ko'rinsin. */
export function PageHeader({ page, locale, badge, heading, intro, children }: PageHeaderProps) {
  return (
    <section className='relative overflow-hidden bg-white pt-24 pb-12 dark:bg-black sm:pt-28 sm:pb-16'>
      <div className='pointer-events-none absolute top-0 left-1/2 h-[360px] w-[560px] -translate-x-1/2 rounded-full bg-blue-500/5 blur-[120px] dark:bg-blue-600/10' />
      <div className='relative z-10 mx-auto max-w-4xl space-y-5 px-4 text-center sm:px-6 lg:px-8'>
        <div className='flex justify-center'>
          <Breadcrumbs page={page} locale={locale} />
        </div>
        <span className='inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-600 dark:border-blue-900 dark:bg-blue-950/80 dark:text-blue-400'>
          {badge}
        </span>
        <h1 className='text-3xl font-black leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl'>
          {heading}
        </h1>
        <p className='mx-auto max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg'>{intro}</p>
        {children}
      </div>
    </section>
  )
}
