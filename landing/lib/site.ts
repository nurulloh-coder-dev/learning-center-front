// Kanonik manzil. `alia.uz` (www'siz) DNS hali tuzalmagan — shu vaqtgacha
// hamma joyda `www.alia.uz` tarqatiladi (docs/SESSIYA-DAVOMI.md).
export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://www.alia.uz').replace(/\/$/, '')

export const SITE_NAME = 'ALIA'

/** Bosh sahifa oxirgi `/` siz — Next canonical'ni ham shunday yozadi, sitemap bilan bir xil bo'lsin. */
export function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`
}
