'use client'

import React, { useEffect } from 'react'
import Image from 'next/image'
import { ArrowRight, LogIn, X } from 'lucide-react'

export interface NavLink {
  href: string
  label: string
}

interface MobileNavDrawerProps {
  links: NavLink[]
  loginLabel: string
  demoLabel: string
  closeLabel: string
  onClose: () => void
  onDemo: () => void
}

/**
 * Telefondagi menyu — o'ngdan chiqadigan yon panel (ilovadagi menyu kabi).
 *
 * Header'dan TASHQARIDA chiziladi: header'da `backdrop-blur` bor, u
 * `fixed` bolani butun ekranga emas, header'ning o'ziga bog'lab qo'yadi.
 * Yopiladi: fonni bosganda, Esc'da, havola yoki X bosilganda.
 */
export function MobileNavDrawer({ links, loginLabel, demoLabel, closeLabel, onClose, onDemo }: MobileNavDrawerProps) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    // Panel ochiq turganda orqadagi sahifa aylanmasin.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  return (
    <div className='fixed inset-0 z-[60] min-[960px]:hidden'>
      <button
        type='button'
        aria-label={closeLabel}
        onClick={onClose}
        className='absolute inset-0 cursor-default bg-black/45 animate-in fade-in duration-200'
      />
      <aside
        role='dialog'
        aria-modal='true'
        className='absolute inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-200 dark:bg-black'
      >
        <div className='flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-neutral-800'>
          <span className='flex items-center gap-2'>
            <Image src='/logo.png' alt='' width={28} height={28} className='h-7 w-7' />
            <span className='text-lg font-black tracking-wider text-black dark:text-white'>A.L.I.A</span>
          </span>
          <button
            type='button'
            onClick={onClose}
            aria-label={closeLabel}
            className='flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-neutral-200 text-neutral-700 dark:border-neutral-800 dark:text-neutral-300'
          >
            <X className='h-5 w-5' />
          </button>
        </div>

        <nav className='flex-1 overflow-y-auto px-3 py-4'>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className='flex min-h-12 items-center rounded-md px-3 text-base font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 hover:text-blue-600 dark:text-neutral-200 dark:hover:bg-neutral-900 dark:hover:text-blue-400'
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className='flex flex-col gap-3 border-t border-neutral-200 p-5 dark:border-neutral-800'>
          <a
            href='/login'
            className='flex w-full items-center justify-center gap-2 rounded-md border border-neutral-300 py-3 text-sm font-semibold text-neutral-900 transition-all hover:bg-neutral-100 dark:border-neutral-800 dark:text-white dark:hover:bg-neutral-900'
          >
            <LogIn className='h-4 w-4' />
            {loginLabel}
          </a>
          <button
            type='button'
            onClick={() => {
              onClose()
              onDemo()
            }}
            className='flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-blue-600 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700'
          >
            {demoLabel}
            <ArrowRight className='h-4 w-4' />
          </button>
        </div>
      </aside>
    </div>
  )
}
