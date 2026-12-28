import { useId, useState, type KeyboardEvent } from 'react'
import { cn } from '@/shared/lib'
import { ChevronDownIcon, inputClasses, type SelectOption } from '@/shared/ui'

interface SearchableSelectProps {
    options: SelectOption[]
    value: string
    onChange: (value: string) => void
    placeholder?: string
    /** Qidiruvga mos variant topilmasa ko'rinadigan matn. */
    emptyText: string
    disabled?: boolean
}

/**
 * Yozib qidiriladigan tanlagich (combobox). Darajalar o'nlab bo'lganda oddiy
 * ro'yxatdan "B1" ni qidirib aylantirish noqulay — administrator nomini
 * yozadi va keraklisini bosadi.
 *
 * Variant `onMouseDown` da tanlanadi: `onClick` gacha input `blur` bo'lib,
 * ro'yxat yopilib ulgurardi.
 */
export function SearchableSelect({ options, value, onChange, placeholder, emptyText, disabled }: SearchableSelectProps) {
    const listId = useId()
    const [open, setOpen] = useState(false)
    const [query, setQuery] = useState('')
    const [active, setActive] = useState(0)

    const selected = options.find((option) => option.value === value)
    const needle = query.trim().toLocaleLowerCase()
    const matches = needle
        ? options.filter((option) => option.label.toLocaleLowerCase().includes(needle))
        : options

    function choose(option: SelectOption) {
        onChange(option.value)
        setQuery('')
        setOpen(false)
    }

    function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setOpen(true)
            const step = event.key === 'ArrowDown' ? 1 : -1
            setActive((current) => Math.min(Math.max(current + step, 0), Math.max(matches.length - 1, 0)))
        } else if (event.key === 'Enter' && open) {
            // Forma yuborilib ketmasin — Enter bu yerda "tanlash" degani.
            event.preventDefault()
            if (matches[active]) choose(matches[active])
        } else if (event.key === 'Escape' && open) {
            event.preventDefault()
            setOpen(false)
            setQuery('')
        }
    }

    return (
        <span className="relative block w-full text-sm">
            <input
                role="combobox"
                aria-expanded={open}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={open && matches[active] ? `${listId}-${active}` : undefined}
                className={cn(inputClasses, 'pr-9')}
                placeholder={selected?.label ?? placeholder}
                disabled={disabled}
                value={open ? query : (selected?.label ?? '')}
                onFocus={() => {
                    setOpen(true)
                    setActive(0)
                }}
                onBlur={() => {
                    setOpen(false)
                    setQuery('')
                }}
                onChange={(event) => {
                    setQuery(event.target.value)
                    setActive(0)
                    setOpen(true)
                }}
                onKeyDown={handleKeyDown}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-fg-faint">
                <ChevronDownIcon size={16} />
            </span>
            {open && (
                <ul
                    id={listId}
                    role="listbox"
                    className="absolute inset-x-0 top-full z-20 mt-1 max-h-64 overflow-y-auto rounded-lg border border-border-base bg-surface-card py-1 shadow-[var(--shadow-card)]"
                >
                    {matches.length === 0 && <li className="px-3 py-2 text-fg-muted">{emptyText}</li>}
                    {matches.map((option, index) => (
                        <li
                            key={option.value}
                            id={`${listId}-${index}`}
                            role="option"
                            aria-selected={option.value === value}
                            className={cn(
                                'cursor-pointer px-3 py-2 text-fg',
                                index === active && 'bg-surface-hover',
                                option.value === value && 'font-medium text-brand'
                            )}
                            onMouseEnter={() => setActive(index)}
                            onMouseDown={(event) => {
                                event.preventDefault()
                                choose(option)
                            }}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </span>
    )
}
