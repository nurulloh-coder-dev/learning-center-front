/**
 * O'qituvchi sahifasining klasslari — qiymatlar `../DESIGN.md` dan.
 *
 * Sahifa kartasiz ("oddiy"): bo'limlar faqat bo'sh joy va ingichka chiziq
 * bilan ajraladi. Shuning uchun bu yerda faqat tugma, guruh "pill"i va
 * jadval qoldi. Ranglar loyiha tokenlari orqali (10-qoida) — dark rejim
 * o'zi ishlaydi.
 */
export const k = {
    // Tugmalar: radius 8px, 14px matn, balandligi ≈ 36px.
    buttonBase:
        'inline-flex cursor-pointer items-center justify-center rounded-lg text-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 max-sm:min-h-11',
    buttonPrimary: 'bg-linear-to-r from-brand to-brand-2 px-4 py-2 font-semibold text-brand-fg hover:brightness-110',
    buttonSecondary:
        'border border-border-strong bg-surface-card px-3.5 py-2 font-medium text-fg hover:bg-surface-hover',
    buttonDark: 'bg-fg px-4 py-2 font-semibold text-fg-inverted hover:opacity-90',
    buttonOutline: 'border border-border-strong px-4 py-2 font-semibold text-fg hover:bg-surface-hover',

    // Jadval: 14px; th 12px; qator ≈ 44px. `uppercase` faqat matnli
    // sarlavhaga (`thLabel`): sanaga qo'yilsa "3 avg" "3 AVG" bo'lib,
    // "o'rtacha" deb o'qilardi.
    table: 'w-full text-left text-sm',
    th: 'py-2 text-xs font-medium tracking-wide whitespace-nowrap text-fg-muted',
    thLabel: 'uppercase',
    // Avatarli qator: 32px avatar + 6px×2 = 44px.
    tdAvatar: 'py-1.5',
    // Gorizontal chekka alohida: birinchi ustun sahifa chetidan boshlanadi
    // (kartasiz sahifada chiziqlar ustidagi ajratgich bilan bir tekis).
    cellX: 'px-3',
    cellFirst: 'pr-3',
    row: 'hover:bg-surface-hover',

    // Guruh tanlash "pill"i — telefonda ham bosishga qulay (44px).
    pill: 'shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 max-sm:min-h-11',
    pillActive: 'bg-linear-to-r from-brand to-brand-2 text-brand-fg',
    pillIdle: 'border border-border-base bg-surface-card text-fg-muted hover:text-fg',
} as const
