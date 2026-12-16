'use client'

import React from 'react'
import { useDemoModal } from '@/context/DemoModalContext'

interface DemoButtonProps {
  className?: string
  children: React.ReactNode
}

/**
 * Demo oynasini ochadigan tugma — server komponentlar ichidagi kichik
 * client "orol". Butun bo'limni client qilmaslik uchun ajratilgan.
 */
export function DemoButton({ className, children }: DemoButtonProps) {
  const { openDemoModal } = useDemoModal()
  return (
    <button type='button' onClick={openDemoModal} className={className}>
      {children}
    </button>
  )
}
