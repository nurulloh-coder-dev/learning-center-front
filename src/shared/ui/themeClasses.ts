/**
 * Dizayn qoidalari — BITTA joyda. Yangi ekranlar oraliq, shrift o'lchami va
 * karta uslubini shu yerdan oladi.
 *
 * Oraliqlar: 4 / 8 / 16 / 24 px → Tailwind `1 / 2 / 4 / 6`.
 * Shriftlar: 12 / 14 / 16 / 24 px → `xs / sm / base / 2xl`.
 */
export const space = {
    page: 'p-4 lg:p-6',
    section: 'gap-4 lg:gap-6',
    card: 'p-4 lg:p-6',
} as const

export const text = {
    metric: 'text-2xl font-bold tracking-tight tabular-nums text-fg',
    heading: 'text-2xl font-bold tracking-tight text-fg',
    title: 'text-base font-semibold text-fg',
    body: 'text-sm text-fg-muted',
    caption: 'text-xs text-fg-muted',
} as const

/** Karta ko'rinishi — `Card`, `Panel`, `StatCard` va davomat jadvalida bir xil. */
export const cardClasses =
    'min-w-0 rounded-card border border-border-base bg-surface-card p-4 text-fg shadow-[var(--shadow-card)] lg:p-6'
