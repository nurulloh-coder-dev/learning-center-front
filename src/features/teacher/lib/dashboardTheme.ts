/**
 * O'qituvchi dashboard'ining dizayn qoidalari — BITTA joyda. Komponentlar
 * oraliq, shrift o'lchami va karta uslubini faqat shu yerdan oladi.
 *
 * Oraliqlar: 4 / 8 / 16 / 24 px → Tailwind `1 / 2 / 4 / 6`.
 * Shriftlar: 12 / 14 / 16 / 24 px → `xs / sm / base / 2xl`.
 * Ranglar: `index.css` dagi `data-palette="logo"` tokenlari.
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
