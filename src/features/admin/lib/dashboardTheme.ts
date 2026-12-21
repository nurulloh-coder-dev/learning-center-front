/**
 * Yangi admin dashboard'ining dizayn qoidalari — BITTA joyda.
 * Dashboard komponentlari bo'sh joy, shrift va karta uslubini faqat shu
 * yerdan oladi. Shunda sahifa "tasodifiy" o'lchamlar bilan to'lib ketmaydi.
 *
 * Chekkalar: 4 / 8 / 16 / 24 px  → Tailwind `1 / 2 / 4 / 6`.
 * Shriftlar: 12 / 14 / 16 / 24 px → `xs / sm / base / 2xl` (to'rttasi, boshqasi yo'q).
 * Asosiy rang: bitta — `brand` (`src/styles/index.css`). Grafik ham shu rangda.
 * Karta: shadcn `Card` (rounded-xl, ingichka chegara, `bg-surface-card`).
 */
export const space = {
    /** Sahifa chekkasi: telefonda 16, kattaroq ekranda 24. */
    page: 'p-4 lg:p-6',
    /** Bo'limlar orasi. */
    section: 'gap-4 lg:gap-6',
    /** Kichik elementlar orasi (ikonka + matn). */
    inline: 'gap-2',
    tight: 'gap-1',
} as const

export const text = {
    /** KPI raqami. */
    metric: 'text-2xl font-semibold tabular-nums tracking-tight',
    /** Karta va sahifa sarlavhasi. */
    title: 'text-base font-semibold',
    body: 'text-sm',
    caption: 'text-xs text-fg-muted',
} as const

/** Grafikning yagona rangi — asosiy brend rangi (hex emas, token). */
export const chartColor = 'var(--color-brand)'
