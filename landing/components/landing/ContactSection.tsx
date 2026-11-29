'use client'

import React, { useState } from 'react'
import { CheckCircle2, MessageSquare } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { TRANSLATIONS } from '@/data/translations'
import { LeadSubmitError, submitLead, type LeadSubmitErrorKind } from '@/lib/leadApi'

const INPUT_CLASSES =
  'w-full rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-2.5 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600'

/**
 * "Savol qoldirish" — demo so'ramasdan oddiy savol berish uchun.
 *
 * Alohida backend yo'q: savol ham ALIA'ning o'z lid formasiga tushadi,
 * matni lid izohida turadi — administrator uni Lidlar doskasida ko'radi.
 */
export function ContactSection() {
  const { language } = useLanguage()
  const t = TRANSLATIONS[language].contact

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<LeadSubmitErrorKind | null>(null)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setSending(true)
    setError(null)
    try {
      await submitLead({ fullName: name, phone, note: `Savol (sayt): ${message.trim()}` })
      setSent(true)
      setName('')
      setPhone('')
      setMessage('')
    } catch (submitError) {
      setError(submitError instanceof LeadSubmitError ? submitError.kind : 'server')
    } finally {
      setSending(false)
    }
  }

  const errorText = error === 'phone' ? t.errorPhone : error === 'server' ? t.errorServer : null

  return (
    <section
      id='contact'
      className='scroll-mt-28 border-t border-neutral-200 bg-neutral-50 py-20 transition-colors duration-200 dark:border-neutral-800 dark:bg-neutral-950 sm:scroll-mt-32'
    >
      <div className='mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8'>
        <div className='space-y-3'>
          <div className='inline-flex h-10 w-10 items-center justify-center rounded-md bg-blue-600 text-white'>
            <MessageSquare className='h-5 w-5' aria-hidden='true' />
          </div>
          <h2 className='text-3xl font-black tracking-tight text-neutral-900 dark:text-white'>{t.heading}</h2>
          <p className='text-base leading-relaxed text-neutral-600 dark:text-neutral-400'>{t.subheading}</p>
        </div>

        {sent ? (
          <div role='status' className='flex flex-col items-center justify-center gap-3 rounded-xl border border-neutral-200 bg-white p-8 text-center dark:border-neutral-800 dark:bg-black'>
            <CheckCircle2 className='h-10 w-10 text-blue-600 dark:text-blue-400' aria-hidden='true' />
            <p className='text-lg font-bold text-neutral-900 dark:text-white'>{t.successTitle}</p>
            <p className='text-sm text-neutral-600 dark:text-neutral-400'>{t.successMessage}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label htmlFor='contact-name' className='mb-1.5 block text-xs font-semibold text-neutral-800 dark:text-neutral-200'>
                {t.nameLabel}
              </label>
              <input id='contact-name' required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePlaceholder} className={INPUT_CLASSES} />
            </div>
            <div>
              <label htmlFor='contact-phone' className='mb-1.5 block text-xs font-semibold text-neutral-800 dark:text-neutral-200'>
                {t.phoneLabel}
              </label>
              <input id='contact-phone' type='tel' required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t.phonePlaceholder} className={INPUT_CLASSES} />
            </div>
            <div>
              <label htmlFor='contact-message' className='mb-1.5 block text-xs font-semibold text-neutral-800 dark:text-neutral-200'>
                {t.messageLabel}
              </label>
              <textarea
                id='contact-message'
                required
                rows={4}
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.messagePlaceholder}
                className={`${INPUT_CLASSES} resize-y`}
              />
            </div>
            {errorText && (
              <p role='alert' className='rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300'>
                {errorText}
              </p>
            )}
            <button
              type='submit'
              disabled={sending}
              className='w-full cursor-pointer rounded-md bg-blue-600 py-3 text-sm font-bold text-white shadow-xs transition-all hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60'
            >
              {sending ? t.sendingBtn : t.submitBtn}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
