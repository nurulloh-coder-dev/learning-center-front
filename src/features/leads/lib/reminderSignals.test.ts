import { afterEach, describe, expect, it, vi } from 'vitest'
import { notificationState, requestNotificationPermission, showReminderNotification } from './reminderSignals'

/** `Notification` o'rniga: ruxsat holati va yaratilgan bildirishnomalar. */
function stubNotification(permission: NotificationPermission) {
    const created: { title: string; options?: NotificationOptions; onclick?: () => void; close: () => void }[] = []
    class FakeNotification {
        static permission = permission
        static requestPermission = vi.fn(() => Promise.resolve<NotificationPermission>('granted'))
        onclick?: () => void
        close = vi.fn()
        constructor(public title: string, public options?: NotificationOptions) {
            created.push(this)
        }
    }
    vi.stubGlobal('Notification', FakeNotification)
    return { created, FakeNotification }
}

afterEach(() => vi.unstubAllGlobals())

const reminder = (onClick = vi.fn()) => ({
    title: 'Qo‘ng‘iroq vaqti',
    body: 'Ali · +998901234567',
    tag: 'lead-reminder-1',
    url: '/leads?lead=1',
    onClick,
})

describe('reminderSignals', () => {
    it('ruxsat berilgan bo‘lsa bildirishnoma chiqaradi va bosilganda lidga olib boradi', () => {
        const { created } = stubNotification('granted')
        const onClick = vi.fn()

        showReminderNotification(reminder(onClick))

        expect(created).toHaveLength(1)
        expect(created[0]!.options).toMatchObject({ body: 'Ali · +998901234567', tag: 'lead-reminder-1' })
        created[0]!.onclick?.()
        expect(onClick).toHaveBeenCalledTimes(1)
    })

    it('ruxsat bo‘lmasa jim o‘tadi', () => {
        const { created } = stubNotification('denied')
        showReminderNotification(reminder())
        expect(created).toHaveLength(0)
    })

    it('rad etilgan ruxsatni qayta so‘ramaydi, so‘ralmaganini so‘raydi', async () => {
        const denied = stubNotification('denied')
        expect(await requestNotificationPermission()).toBe('denied')
        expect(denied.FakeNotification.requestPermission).not.toHaveBeenCalled()

        const fresh = stubNotification('default')
        expect(await requestNotificationPermission()).toBe('granted')
        expect(fresh.FakeNotification.requestPermission).toHaveBeenCalledTimes(1)
    })

    it('API yo‘q brauzerda — "unsupported"', () => {
        vi.stubGlobal('Notification', undefined)
        expect(notificationState()).toBe('unsupported')
    })
})
