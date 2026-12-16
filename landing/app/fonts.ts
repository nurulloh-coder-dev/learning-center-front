import localFont from 'next/font/local'

// Geist — fontsource paketidagi fayldan, `next/font` orqali: o'z domenimizdan
// beriladi, oldindan yuklanadi (preload) va matn yuklanguncha sakramaydi.
// Google Fonts ishlatilmaydi — build tarmoqqa bog'liq bo'lmasin.
//
// Lotin va kirill ikki alohida shrift: lotin harflari kirill faylida yo'q,
// brauzer har harfni stekdagi birinchi mos shriftdan oladi.
export const geistLatin = localFont({
  src: '../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-geist-latin',
  // Fallback (Arial) kirill harflarini ham "yutib" yuborardi — u kirill shriftining o'zida.
  adjustFontFallback: false,
})

export const geistCyrillic = localFont({
  src: '../node_modules/@fontsource-variable/geist/files/geist-cyrillic-wght-normal.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-geist-cyrillic',
  // O'zbekcha sahifalarda kerak emas; ruscha sahifada CSS bilan yuklanadi.
  preload: false,
})

export const fontVariables = `${geistLatin.variable} ${geistCyrillic.variable}`
