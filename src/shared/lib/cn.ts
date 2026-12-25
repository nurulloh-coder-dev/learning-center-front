import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/** `rounded-card` — bizning token; aytilmasa `rounded-lg` bilan ziddiyati topilmaydi. */
const twMerge = extendTailwindMerge({ extend: { theme: { radius: ['card'] } } })

/**
 * Shartli class nomlarini birlashtiradi (shadcn/ui dagi `cn`).
 *
 * `twMerge` ziddiyatli klasslardan oxirgisini qoldiradi (`px-2` + `px-4`):
 * komponentlar `className` orqali ustidan yozishga tayanadi.
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs))
}
