'use client'

import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Dropdown } from '@/components/ui/Dropdown'
import { useLanguage } from '@/context/LanguageContext'
import { TRANSLATIONS } from '@/data/translations'
import { CONTACT_TABS, useContactForm, type ContactTab } from '@/hooks/useContactForm'
import { demoNote, partnershipNote, questionNote } from '@/lib/leadNotes'

const INPUT_CLASSES =
  'w-full rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-2.5 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600'
const LABEL_CLASSES = 'mb-1.5 block text-xs font-semibold text-neutral-800 dark:text-neutral-200'

/**
 * Bitta forma, uch tab: Demo / Hamkorlik / Savol. Demo tabi demo oynasi
 * (`DemoModal`) bilan bir xil ma'lumotni yig'adi va bir xil izoh yozadi.
 */
export function ContactForm() {
  const { language } = useLanguage()
  const t = TRANSLATIONS[language].contact
  const demoT = TRANSLATIONS[language].demoModal
  const { tab, selectTab, fields, update, sending, sentTab, error, submit } = useContactForm()

  const tabLabels: Record<ContactTab, string> = {
    demo: t.tabDemo,
    partnership: t.tabPartnership,
    question: t.tabQuestion,
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (tab === 'demo') {
      const studentsLabel = demoT.studentsOptions.find((option) => option.value === fields.studentsCount)?.label
      void submit(demoNote({ centerName: fields.centerName, studentsLabel, preferredTime: fields.preferredTime }))
    } else if (tab === 'partnership') {
      void submit(partnershipNote(fields.organization, fields.message))
    } else {
      void submit(questionNote(fields.message))
    }
  }

  const errorText = error === 'phone' ? t.errorPhone : error === 'server' ? t.errorServer : null

  return (
    <div className='rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs dark:border-neutral-800 dark:bg-neutral-950 sm:p-8'>
      <div role='tablist' aria-label={t.tabsLabel} className='mb-6 grid grid-cols-3 gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-900'>
        {CONTACT_TABS.map((value) => (
          <button
            key={value}
            type='button'
            role='tab'
            id={`contact-tab-${value}`}
            aria-selected={tab === value}
            aria-controls='contact-panel'
            onClick={() => selectTab(value)}
            className={`cursor-pointer rounded-md px-2 py-2 text-xs font-bold transition-colors sm:text-sm ${
              tab === value
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            {tabLabels[value]}
          </button>
        ))}
      </div>

      <div id='contact-panel' role='tabpanel' aria-labelledby={`contact-tab-${tab}`}>
        {sentTab === tab ? (
          <div role='status' className='flex flex-col items-center justify-center gap-3 py-10 text-center'>
            <CheckCircle2 className='h-10 w-10 text-blue-600 dark:text-blue-400' aria-hidden='true' />
            <p className='text-lg font-bold text-neutral-900 dark:text-white'>
              {tab === 'demo' ? demoT.confirmedTitle : t.successTitle}
            </p>
            <p className='text-sm text-neutral-600 dark:text-neutral-400'>
              {tab === 'demo' ? demoT.confirmedMessage : t.successMessage}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='grid gap-4 sm:grid-cols-2'>
              <div>
                <label htmlFor='contact-name' className={LABEL_CLASSES}>{t.nameLabel}</label>
                <input id='contact-name' required autoComplete='name' value={fields.name} onChange={(e) => update('name', e.target.value)} placeholder={t.namePlaceholder} className={INPUT_CLASSES} />
              </div>
              <div>
                <label htmlFor='contact-phone' className={LABEL_CLASSES}>{t.phoneLabel}</label>
                <input id='contact-phone' type='tel' required autoComplete='tel' value={fields.phone} onChange={(e) => update('phone', e.target.value)} placeholder={t.phonePlaceholder} className={INPUT_CLASSES} />
              </div>
            </div>

            {tab === 'demo' && (
              <>
                <div>
                  <label htmlFor='contact-center' className={LABEL_CLASSES}>{demoT.centerNameLabel}</label>
                  <input id='contact-center' required value={fields.centerName} onChange={(e) => update('centerName', e.target.value)} placeholder={demoT.centerNamePlaceholder} className={INPUT_CLASSES} />
                </div>
                <Dropdown<string>
                  label={demoT.studentsDropdownLabel}
                  options={demoT.studentsOptions}
                  value={fields.studentsCount}
                  onChange={(value) => update('studentsCount', value)}
                />
                <fieldset>
                  <legend className={LABEL_CLASSES}>{demoT.preferredTimeLabel}</legend>
                  <div className='grid grid-cols-1 gap-2 text-xs sm:grid-cols-2'>
                    {demoT.timeOptions.map((time) => (
                      <button
                        key={time}
                        type='button'
                        aria-pressed={fields.preferredTime === time}
                        onClick={() => update('preferredTime', time)}
                        className={`cursor-pointer rounded-md border p-2.5 text-left transition-all ${
                          fields.preferredTime === time
                            ? 'border-blue-600 bg-blue-600 font-bold text-white'
                            : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:text-white'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </>
            )}

            {tab === 'partnership' && (
              <div>
                <label htmlFor='contact-organization' className={LABEL_CLASSES}>{t.organizationLabel}</label>
                <input id='contact-organization' value={fields.organization} onChange={(e) => update('organization', e.target.value)} placeholder={t.organizationPlaceholder} className={INPUT_CLASSES} />
              </div>
            )}

            {tab !== 'demo' && (
              <div>
                <label htmlFor='contact-message' className={LABEL_CLASSES}>
                  {tab === 'partnership' ? t.partnershipLabel : t.messageLabel}
                </label>
                <textarea
                  id='contact-message'
                  required
                  rows={4}
                  maxLength={1000}
                  value={fields.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder={tab === 'partnership' ? t.partnershipPlaceholder : t.messagePlaceholder}
                  className={`${INPUT_CLASSES} resize-y`}
                />
              </div>
            )}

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
              {sending ? t.sendingBtn : tab === 'demo' ? demoT.confirmBtn : t.submitBtn}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
