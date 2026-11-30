import type { UserDto } from '@/shared/types'
import { db, demoUser, getDemoRole, json, makeToken, noContent } from './state'

export function handleAuth(path: string): Response | null {
    // Demo'da kirish har doim bir bosqichda — tashkilot tanlash faqat bir
    // nechta markazda o'qiydigan o'quvchida chiqadi, demo esa bitta markaz.
    if (path === '/auth/select-organization') {
        return json({ token: makeToken(getDemoRole()), expiry: '2099-01-01T00:00:00Z' })
    }
    // Haqiqiy backend refresh cookie'ni o'chiradi; demo'da cookie yo'q.
    if (path === '/auth/logout') return noContent()
    if (path === '/auth/refresh-token' || path === '/auth/login') {
        return json({ token: makeToken(getDemoRole()), expiry: '2099-01-01T00:00:00Z' })
    }
    if (path === '/auth/me') {
        // Rol demo almashtirgichidagi bilan bir xil bo'lsin — aks holda
        // o'qituvchi panelida profil "Administrator" deb turardi. O'qituvchiga
        // demo guruhlarining o'qituvchisi ismi: salomda haqiqiy ism ko'rinadi.
        const role = getDemoRole() as UserDto['role']
        if (role === 'TEACHER') {
            // Demo rasmlarida "DF" yozilgan — o'qituvchida ism harflari chiqsin.
            const teacher = db.teachers[0]?.userDto
            return json({ ...demoUser, role, fullName: teacher?.fullName ?? demoUser.fullName, imageUrl: undefined })
        }
        return json({ ...demoUser, role })
    }
    if (path === '/auth/change-password') {
        // Demo'da har doim muvaffaqiyatli — haqiqiy tekshiruv backendda.
        return json({ response: 'Password changed successfully' })
    }
    return null
}
