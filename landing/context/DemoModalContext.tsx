'use client'

import React, { createContext, useContext, useState } from 'react'
import { DemoForm } from '@/types/landing'
import { LeadSubmitError, submitLead, type LeadSubmitErrorKind } from '@/lib/leadApi'

interface DemoModalContextType {
  isDemoModalOpen: boolean
  setIsDemoModalOpen: (open: boolean) => void
  openDemoModal: () => void
  closeDemoModal: () => void
  demoStep: 1 | 2
  setDemoStep: (step: 1 | 2) => void
  demoForm: DemoForm
  setDemoForm: React.Dispatch<React.SetStateAction<DemoForm>>
  demoSubmitted: boolean
  demoSending: boolean
  demoError: LeadSubmitErrorKind | null
  /** `note` — markaz nomi, sig'im va qulay vaqt; tilga bog'liq, shuning uchun modal yig'adi. */
  submitDemo: (note: string) => Promise<void>
}

const DemoModalContext = createContext<DemoModalContextType | undefined>(undefined)

const INITIAL_FORM_STATE: DemoForm = {
  name: '',
  phone: '',
  centerName: '',
  studentsCount: '100-300',
  // Bo'sh — foydalanuvchi o'zi tanlamaguncha hech biri belgilanmasin.
  preferredTime: '',
}

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false)
  const [demoStep, setDemoStep] = useState<1 | 2>(1)
  const [demoForm, setDemoForm] = useState<DemoForm>(INITIAL_FORM_STATE)
  const [demoSubmitted, setDemoSubmitted] = useState(false)
  const [demoSending, setDemoSending] = useState(false)
  const [demoError, setDemoError] = useState<LeadSubmitErrorKind | null>(null)

  const openDemoModal = () => setIsDemoModalOpen(true)
  const closeDemoModal = () => {
    setIsDemoModalOpen(false)
    setDemoError(null)
  }

  /**
   * Ilgari bu yer faqat "yuborildi" deb ko'rsatib, hech qayerga yubormas edi —
   * arizalar yo'qolardi. Endi muvaffaqiyat faqat server 2xx qaytarganda.
   */
  async function submitDemo(note: string) {
    setDemoSending(true)
    setDemoError(null)
    try {
      await submitLead({ fullName: demoForm.name, phone: demoForm.phone, note })
      setDemoSubmitted(true)
      setTimeout(() => {
        setDemoSubmitted(false)
        setIsDemoModalOpen(false)
        setDemoStep(1)
        setDemoForm(INITIAL_FORM_STATE)
      }, 2800)
    } catch (error) {
      const kind = error instanceof LeadSubmitError ? error.kind : 'server'
      setDemoError(kind)
      // Telefon xato bo'lsa — uni tuzatish uchun birinchi qadamga qaytamiz.
      if (kind === 'phone') setDemoStep(1)
    } finally {
      setDemoSending(false)
    }
  }

  return (
    <DemoModalContext.Provider
      value={{
        isDemoModalOpen,
        setIsDemoModalOpen,
        openDemoModal,
        closeDemoModal,
        demoStep,
        setDemoStep,
        demoForm,
        setDemoForm,
        demoSubmitted,
        demoSending,
        demoError,
        submitDemo,
      }}
    >
      {children}
    </DemoModalContext.Provider>
  )
}

export function useDemoModal() {
  const context = useContext(DemoModalContext)
  if (!context) {
    throw new Error('useDemoModal must be used within a DemoModalProvider')
  }
  return context
}
