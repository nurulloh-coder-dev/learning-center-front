/**
 * Ombordagi tanlov manzilda turadi (`?course=…&level=…`): brauzerning "Orqaga"
 * tugmasi va tahrirlagichdagi qaytish havolasi o'sha darajaga qaytaradi.
 */
export function storagePath(courseId?: string | null, levelId?: string | null): string {
    const params = new URLSearchParams()
    if (courseId) params.set('course', courseId)
    if (courseId && levelId) params.set('level', levelId)
    const query = params.toString()
    return query ? `/homework?${query}` : '/homework'
}

/** Yangi vazifa — kurs va daraja oldindan to'ldirilgan holda. */
export function newHomeworkPath(courseId?: string | null, levelId?: string | null): string {
    return storagePath(courseId, levelId).replace('/homework', '/homework/new')
}

/**
 * Studiya yangi oynada (tab) ochiladi — butun ekran unga qoladi, ombor esa o'z joyida
 * turadi. Kirish httpOnly refresh cookie orqali yangi oynada ham tiklanadi.
 */
export function openStudio(path: string) {
    window.open(path, '_blank', 'noopener')
}
