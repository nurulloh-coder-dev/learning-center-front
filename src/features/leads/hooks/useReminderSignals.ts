import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useT } from '@/shared/i18n'
import type { LeadDto } from '@/shared/types'
import { freshReminders, reminderKey } from '../lib/reminders'
import { playReminderChime, showReminderNotification, unlockReminderSound } from '../lib/reminderSignals'

/**
 * Yangi kelgan eslatma uchun bir marta ovoz va (sahifa ko'rinmayotgan
 * bo'lsa) brauzer bildirishnomasi. Sahifa oldinda turgan bo'lsa oynaning
 * o'zi yetarli — ikki marta xabar berish bezovta qiladi.
 */
export function useReminderSignals(due: LeadDto[]) {
    const { t } = useT()
    const navigate = useNavigate()
    const announced = useRef(new Set<string>())

    useEffect(() => {
        window.addEventListener('pointerdown', unlockReminderSound, { once: true })
        return () => window.removeEventListener('pointerdown', unlockReminderSound)
    }, [])

    useEffect(() => {
        const fresh = freshReminders(due, announced.current)
        if (fresh.length === 0) return
        fresh.forEach((lead) => announced.current.add(reminderKey(lead)))
        playReminderChime()

        if (document.visibilityState === 'visible' && document.hasFocus()) return
        fresh.forEach((lead) => {
            const url = `/leads?lead=${encodeURIComponent(lead.id)}`
            showReminderNotification({
                title: t('lead.reminder.title'),
                body: [lead.fullName || t('lead.unnamed'), lead.phone].filter(Boolean).join(' · '),
                tag: `lead-reminder-${lead.id}`,
                url,
                onClick: () => navigate(url),
            })
        })
    }, [due, navigate, t])
}
