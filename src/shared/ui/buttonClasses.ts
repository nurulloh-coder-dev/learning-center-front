import type { ButtonSize, ButtonVariant } from './Button'

const solid = 'bg-brand text-brand-fg hover:bg-brand/90'

/** Variant klasslari komponentdan tashqarida turadi, Fast Refresh barqaror qoladi. */
export const buttonVariantClasses: Record<ButtonVariant, string> = {
    // Asosiy harakat — logotip ko'ki, bir tusli.
    primary: solid,
    brand: solid,
    success: 'bg-success text-white hover:bg-success/90',
    // Ikkinchi darajali rangli harakat: chegarali, asosiy tugma bilan yonma-yon
    // turganda qaysi biri muhimligi bilinib turadi.
    purple: 'border-accent/40 bg-surface-card text-accent-fg hover:bg-accent-soft',
    secondary: 'border-border-strong bg-surface-card text-fg hover:bg-surface-hover',
    ghost: 'text-fg-muted hover:bg-surface-muted hover:text-fg',
    danger: 'bg-danger-soft text-danger-fg hover:bg-danger hover:text-white',
}

export const buttonSizeClasses: Record<ButtonSize, string> = {
    // Telefonda 44px — barmoq uchun eng kam o'lcham.
    sm: 'min-h-9 max-sm:min-h-11 px-3.5 text-sm',
    md: 'min-h-9 max-sm:min-h-11 px-4 text-sm',
}
