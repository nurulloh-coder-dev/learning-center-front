'use client'

import { useState } from 'react'
import { LeadSubmitError, submitLead, type LeadSubmitErrorKind } from '@/lib/leadApi'

export const CONTACT_TABS = ['demo', 'partnership', 'question'] as const
export type ContactTab = (typeof CONTACT_TABS)[number]

export interface ContactFields {
  name: string
  phone: string
  centerName: string
  studentsCount: string
  preferredTime: string
  organization: string
  message: string
}

const EMPTY_FIELDS: ContactFields = {
  name: '',
  phone: '',
  centerName: '',
  studentsCount: '100-300',
  preferredTime: '',
  organization: '',
  message: '',
}

/**
 * Bog'lanish formasi holati. Uch tab bitta formaga yig'ilgan: ism va
 * telefon umumiy, tab almashganda yozilgan narsa o'chmaydi. Hammasi
 * ALIA'ning o'z lid formasiga tushadi — farq faqat izoh matnida.
 */
export function useContactForm() {
  const [tab, setTab] = useState<ContactTab>('demo')
  const [fields, setFields] = useState<ContactFields>(EMPTY_FIELDS)
  const [sending, setSending] = useState(false)
  const [sentTab, setSentTab] = useState<ContactTab | null>(null)
  const [error, setError] = useState<LeadSubmitErrorKind | null>(null)

  function update<K extends keyof ContactFields>(key: K, value: ContactFields[K]) {
    setFields((previous) => ({ ...previous, [key]: value }))
  }

  async function submit(note: string) {
    setSending(true)
    setError(null)
    try {
      await submitLead({ fullName: fields.name, phone: fields.phone, note })
      setSentTab(tab)
      setFields(EMPTY_FIELDS)
    } catch (submitError) {
      setError(submitError instanceof LeadSubmitError ? submitError.kind : 'server')
    } finally {
      setSending(false)
    }
  }

  function selectTab(next: ContactTab) {
    setTab(next)
    setSentTab(null)
    setError(null)
  }

  return { tab, selectTab, fields, update, sending, sentTab, error, submit }
}
