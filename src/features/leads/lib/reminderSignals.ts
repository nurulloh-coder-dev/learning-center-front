/**
 * Eslatma vaqti kelganda — sahifadagi oynadan tashqari ovoz va brauzer
 * bildirishnomasi. Administrator ko'pincha boshqa tabda (Telegram, Excel)
 * ishlaydi va sahifadagi oynani ko'rmay qolardi.
 *
 * Ikkalasi ham ixtiyoriy: brauzer ruxsat bermasa yoki API yo'q bo'lsa jim
 * o'tib ketadi — eslatma oynasi baribir chiqadi.
 *
 * Cheklov: brauzer YOPIQ bo'lsa hech biri ishlamaydi — buning uchun backend
 * push yuborishi kerak (`docs/backend-api-request.md`).
 */

let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext | null {
    if (typeof AudioContext === 'undefined') return null
    audioContext ??= new AudioContext()
    return audioContext
}

/**
 * Ovozni "ochib qo'yish". Brauzer ovozni faqat foydalanuvchi sahifada biror
 * narsa bosgandan keyin ruxsat beradi; shuning uchun birinchi bosishda
 * kontekst yaratiladi — keyin u fonda turgan tabda ham chala oladi.
 */
export function unlockReminderSound(): void {
    try {
        void getAudioContext()?.resume()
    } catch {
        // Ovoz ixtiyoriy.
    }
}

/** Qisqa ikki tonli "ding-dong" — fayl yuklanmaydi, Web Audio bilan chiziladi. */
export function playReminderChime(): void {
    try {
        const context = getAudioContext()
        if (!context) return
        void context.resume()
        const start = context.currentTime
        ;[880, 660].forEach((frequency, index) => {
            const at = start + index * 0.22
            const oscillator = context.createOscillator()
            const gain = context.createGain()
            oscillator.type = 'sine'
            oscillator.frequency.value = frequency
            gain.gain.setValueAtTime(0.0001, at)
            gain.gain.exponentialRampToValueAtTime(0.3, at + 0.02)
            gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.4)
            oscillator.connect(gain).connect(context.destination)
            oscillator.start(at)
            oscillator.stop(at + 0.42)
        })
    } catch {
        // Ovoz ixtiyoriy.
    }
}

const ICON = '/app-icon-192.png'

export type NotificationState = 'unsupported' | NotificationPermission

export function notificationState(): NotificationState {
    return typeof Notification === 'undefined' ? 'unsupported' : Notification.permission
}

/**
 * Ruxsat so'rash — faqat foydalanuvchi bosganda chaqiriladi (Safari va
 * Firefox boshqa paytda so'rashga yo'l qo'ymaydi). Allaqachon berilgan yoki
 * rad etilgan bo'lsa qayta so'ramaydi.
 */
export async function requestNotificationPermission(): Promise<NotificationState> {
    if (notificationState() !== 'default') return notificationState()
    try {
        return await Notification.requestPermission()
    } catch {
        return notificationState()
    }
}

interface ReminderNotification {
    title: string
    body: string
    /** Bir lid uchun bitta bildirishnoma — qayta chiqsa eskisini almashtiradi. */
    tag: string
    /** Bosilganda ochiladigan sahifa — service worker yo'lida ham kerak (`public/sw.js`). */
    url: string
    onClick: () => void
}

/**
 * Brauzer bildirishnomasi. Android Chrome `new Notification()` ni taqiqlaydi
 * ("Illegal constructor") — u yerda faqat service worker orqali ko'rsatiladi;
 * SW bo'lmasa jim o'tadi.
 */
export function showReminderNotification({ title, body, tag, url, onClick }: ReminderNotification): void {
    if (notificationState() !== 'granted') return
    try {
        const notification = new Notification(title, { body, tag, icon: ICON })
        notification.onclick = () => {
            window.focus()
            onClick()
            notification.close()
        }
    } catch {
        void navigator.serviceWorker?.getRegistration().then((registration) =>
            registration?.showNotification(title, { body, tag, icon: ICON, data: { url } })
        )
    }
}
