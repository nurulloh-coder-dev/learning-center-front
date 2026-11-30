/*
 * ALIA service worker — ataylab hech narsani KESHLAMAYDI.
 *
 * Nega bor: (1) Android Chrome bildirishnomani faqat service worker orqali
 * ko'rsatadi (`new Notification()` u yerda taqiqlangan); (2) bildirishnoma
 * bosilganda ochiq oynani topib, kerakli sahifaga olib boradi.
 *
 * Nega keshlamaydi: CRM tarmoqsiz baribir ishlamaydi, kesh esa yangi
 * deploy'dan keyin eski ilovani ko'rsatib qo'yish xavfini tug'diradi.
 * `fetch` tinglovchisi yo'q — so'rovlar brauzerning o'zidan o'tadi.
 */
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

self.addEventListener('notificationclick', (event) => {
    event.notification.close()
    const url = (event.notification.data && event.notification.data.url) || '/login'
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
            const open = windows.find((client) => 'focus' in client)
            if (open) return open.navigate(url).then((client) => (client || open).focus())
            return self.clients.openWindow(url)
        })
    )
})
