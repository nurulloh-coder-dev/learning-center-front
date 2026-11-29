/**
 * Kompas uslubidagi klasslar — qiymatlar `../DESIGN.md` dan.
 *
 * Sahifa va `K*` komponentlari faqat shu jadvaldan foydalanadi: o'lcham yoki
 * rang o'zgarsa, bitta joy tuzatiladi. Ranglar loyiha tokenlari orqali
 * (10-qoida), shuning uchun dark rejim o'zi ishlaydi.
 */
export const k = {
    // Kartochka: radius 16px, yupqa border, hover'da 4px ko'tariladi. Fon
    // shaffof EMAS: jadvalning yopishqoq ustuni (to'liq fon) dark rejimda
    // yarim shaffof kartadan ajralib, alohida to'rtburchak bo'lib ko'rinardi.
    card: 'rounded-2xl border border-border-base bg-surface-card transition-all duration-300',
    cardHover:
        'hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_16px_35px_-20px_color-mix(in_srgb,var(--brand)_35%,transparent)]',
    cardPad: 'p-6',
    cardPadStat: 'p-5',
    // Hero: yagona tint fonli karta (kompas `OverviewPanels`).
    hero: 'rounded-2xl border border-border-base bg-linear-to-br from-brand-2/20 via-accent-soft to-brand/10 p-6',
    // Hero ichidagi qisqa faktlar (daraja, vaqt, xona) — matn qatoridan tezroq o'qiladi.
    chip: 'rounded-full border border-border-base bg-surface-card/70 px-3 py-1 text-xs font-medium text-fg-muted',

    // Bo'limlar: orasi 32px, grid ichida 20px.
    section: 'mb-8 grid gap-5',

    // Tipografiya
    eyebrow: 'text-sm text-fg-muted',
    heroTitle: 'mt-1 text-2xl font-semibold tracking-tight text-fg sm:text-3xl',
    h2: 'text-lg font-semibold text-fg',
    body: 'text-sm leading-relaxed text-fg-muted',
    muted: 'text-fg-muted',
    statLabel: 'text-sm text-fg-muted',
    statValue: 'mt-2 text-2xl font-bold tracking-tight text-fg',
    statHint: 'text-xs text-fg-muted',

    // Tugmalar: radius 8px, 14px matn, balandligi ≈ 36px.
    buttonBase:
        'inline-flex cursor-pointer items-center justify-center rounded-lg text-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50',
    buttonPrimary: 'bg-linear-to-r from-brand to-brand-2 px-4 py-2 font-semibold text-brand-fg hover:brightness-110',
    buttonSecondary:
        'border border-border-strong bg-surface-card px-3.5 py-2 font-medium text-fg-muted hover:-translate-y-0.5 hover:bg-surface-hover',
    // Hero ichidagi asosiy tugma kompasda to'q (gradient emas).
    buttonDark: 'bg-fg px-4 py-2 font-semibold text-fg-inverted hover:-translate-y-0.5 hover:opacity-90',
    buttonOutline:
        'border border-border-strong px-4 py-2 font-semibold text-fg hover:-translate-y-0.5 hover:bg-surface-card/60',

    // Progress: 10px, to'liq radius, gradient to'ldirish.
    progressTrack: 'h-2.5 rounded-full bg-surface-muted',
    progressFill: 'h-2.5 rounded-full bg-linear-to-r from-brand to-brand-2',

    // Jadval: 14px; th 12px; td 12×12px (qator ≈ 44px); chiziq o'rniga hover.
    // `uppercase` faqat matnli sarlavhaga (`thLabel`): sanaga qo'yilsa
    // "3 avg" "3 AVG" bo'lib, "o'rtacha" deb o'qilardi.
    table: 'w-full text-left text-sm',
    th: 'px-3 py-2 text-xs font-medium tracking-wide whitespace-nowrap text-fg-muted',
    thLabel: 'uppercase',
    td: 'px-3 py-3',
    // Avatarli qator: 32px avatar + 6px×2 = 44px — DESIGN.md dagi qator balandligi saqlanadi.
    tdAvatar: 'px-3 py-1.5',
    row: 'hover:bg-surface-hover',

    // Ro'yxat bandi (kompas menyu bandi: 14×10px, radius 12px).
    listItem:
        'w-full cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-brand',
    listItemActive: 'bg-linear-to-r from-brand to-brand-2 text-brand-fg shadow-lg shadow-brand/20',
    listItemIdle: 'text-fg-muted hover:translate-x-1 hover:bg-surface-hover hover:text-fg',
    // Telefondagi "pill" tasma (kompas mobil menyusi).
    pill: 'shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200',
    pillActive: 'bg-linear-to-r from-brand to-brand-2 text-brand-fg',
    pillIdle: 'border border-border-base bg-surface-card text-fg-muted hover:text-fg',
} as const
