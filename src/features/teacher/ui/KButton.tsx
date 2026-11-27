import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/shared/lib'
import { k } from './kompasClasses'

export type KButtonVariant = 'primary' | 'secondary' | 'dark' | 'outline'

const VARIANT: Record<KButtonVariant, string> = {
    primary: k.buttonPrimary,
    secondary: k.buttonSecondary,
    dark: k.buttonDark,
    outline: k.buttonOutline,
}

interface KButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: KButtonVariant
}

export function KButton({ variant = 'secondary', className, type = 'button', ...rest }: KButtonProps) {
    return <button type={type} className={cn(k.buttonBase, VARIANT[variant], className)} {...rest} />
}
