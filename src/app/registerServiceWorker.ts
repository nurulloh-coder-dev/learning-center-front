/**
 * Service worker'ni ro'yxatdan o'tkazish (`public/sw.js`).
 *
 * Faqat production build'da: dev serverda SW eski modullarni ushlab qolib,
 * Fast Refresh bilan to'qnashadi. Xato bo'lsa ilova ishlayveradi — SW faqat
 * bildirishnoma uchun.
 */
export function registerServiceWorker(): void {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    window.addEventListener(
        'load',
        () => {
            navigator.serviceWorker.register('/sw.js').catch(() => {
                // SW ixtiyoriy.
            })
        },
        { once: true }
    )
}
