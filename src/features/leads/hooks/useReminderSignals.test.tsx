import { afterEach, describe, expect, it, vi } from 'vitest'
import type { LeadDto } from '@/shared/types'
import { renderWithProviders } from '@/test/renderWithProviders'
import { useReminderSignals } from './useReminderSignals'

function Probe({ due }: { due: LeadDto[] }) {
    useReminderSignals(due)
    return null
}

function stubGrantedNotification() {
    const titles: string[] = []
    class FakeNotification {
        static permission: NotificationPermission = 'granted'
        constructor(title: string) {
            titles.push(title)
        }
    }
    vi.stubGlobal('Notification', FakeNotification)
    return titles
}

const LEAD: LeadDto = { id: 'l1', fullName: 'Ali', phone: '+998901234567', status: 'CALL_LATER', callAt: '2026-11-29T10:00:00', version: 0 }

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
})

describe('useReminderSignals', () => {
    it('boshqa tabda bo‘lsa bir marta bildirishnoma beradi, qayta hisoblashda takrorlamaydi', () => {
        const titles = stubGrantedNotification()
        vi.spyOn(document, 'hasFocus').mockReturnValue(false)

        const { rerender } = renderWithProviders(<Probe due={[LEAD]} />)
        rerender(<Probe due={[{ ...LEAD }]} />)

        expect(titles).toEqual(['Qo‘ng‘iroq qilish vaqti keldi'])
    })

    it('sahifa oldinda bo‘lsa bildirishnoma chiqmaydi — oyna yetarli', () => {
        const titles = stubGrantedNotification()
        vi.spyOn(document, 'hasFocus').mockReturnValue(true)

        renderWithProviders(<Probe due={[LEAD]} />)

        expect(titles).toEqual([])
    })
})
