import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * shadcn/ui komponentlari uchun `cn`. `shared/lib/cn` dan farqi —
 * `twMerge` ziddiyatli klasslarni (`px-2` + `px-4`) birlashtiradi:
 * shadcn primitivlari `className` orqali ustidan yozishga tayanadi.
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs))
}
