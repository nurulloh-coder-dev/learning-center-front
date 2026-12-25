import type { SelectHTMLAttributes } from 'react'
import { cn } from '@/shared/lib'
import { ChevronDownIcon } from './icons'
import { inputClasses } from './inputClasses'

export interface SelectOption {
    value: string
    label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    options: SelectOption[]
    /** Bo'sh variant matni; berilmasa bo'sh variant ko'rsatilmaydi. */
    placeholder?: string
}

/**
 * shadcn/ui `native-select`: ko'rinishi bizniki, ro'yxatning o'zi brauzerniki —
 * telefonda tizim tanlagichi ochiladi, u barmoq uchun qulayroq.
 *
 * `className` (kenglik, shrift) o'ramga beriladi, `select` uni to'ldiradi.
 */
export function Select({ options, placeholder, className, ...props }: SelectProps) {
    return (
        <span className={cn('relative block w-full text-sm', className)}>
            <select
                className={cn(
                    inputClasses,
                    'cursor-pointer appearance-none pr-9 [font-size:inherit]',
                    // CSS'da `<select>` doim `:read-only` — busiz bloklangandek kulrang chiqadi.
                    'read-only:bg-surface-card read-only:text-fg'
                )}
                {...props}
            >
                {placeholder !== undefined && <option value="">{placeholder}</option>}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-fg-faint">
                <ChevronDownIcon size={16} />
            </span>
        </span>
    )
}
