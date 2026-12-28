/**
 * Rasmni yuklashdan oldin kichraytirish. Backend 2 MB dan katta rasmni qabul qilmaydi
 * (`ImageService.validateImage`): telefon surati odatda 3–5 MB bo'ladi.
 *
 * `shared` da — profil rasmi (settings) ham, keyin uy vazifasi rasmi (homework) ham ishlatadi.
 */

/** Backenddagi chegara bilan bir xil. */
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024

/** Uzun tomoni shundan oshmaydi — ekranda ko'rsatish uchun yetarli. */
const MAX_SIDE = 1600

/** Rasm o'lchamini uzun tomoni `maxSide` dan oshmaydigan qilib, nisbatini saqlab kichraytiradi. */
export function fitSize(width: number, height: number, maxSide = MAX_SIDE): { width: number; height: number } {
    const scale = Math.min(1, maxSide / Math.max(width, height))
    return { width: Math.round(width * scale), height: Math.round(height * scale) }
}

/**
 * 2 MB gacha bo'lsa — o'zgarishsiz qaytaradi (PNG shaffofligi saqlansin). Kattasini JPEG ga
 * o'tkazib, sig'guncha sifatni, keyin o'lchamni pasaytiradi. Brauzer rasmni o'qiy olmasa,
 * asl fayl qaytadi — backend o'zi rad etadi va xato ko'rsatiladi.
 */
export async function compressImage(file: File): Promise<File> {
    if (file.size <= MAX_IMAGE_BYTES || typeof createImageBitmap === 'undefined') return file
    let bitmap: ImageBitmap
    try {
        bitmap = await createImageBitmap(file)
    } catch {
        return file
    }
    const name = file.name.replace(/\.[^.]+$/, '') + '.jpg'
    for (const maxSide of [MAX_SIDE, 1200, 900]) {
        const { width, height } = fitSize(bitmap.width, bitmap.height, maxSide)
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) break
        // JPEG shaffoflikni bilmaydi — PNG ning shaffof joyi qora bo'lib qolmasin.
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(bitmap, 0, 0, width, height)
        for (const quality of [0.85, 0.7, 0.55]) {
            const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
            if (blob && blob.size <= MAX_IMAGE_BYTES) {
                bitmap.close()
                return new File([blob], name, { type: 'image/jpeg' })
            }
        }
    }
    bitmap.close()
    return file
}
