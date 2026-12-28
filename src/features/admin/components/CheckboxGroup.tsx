import { cn } from '@/shared/lib'
import type { SelectOption } from '@/shared/ui'

interface CheckboxGroupProps {
    legend: string
    options: SelectOption[]
    value: string[]
    onChange: (value: string[]) => void
    /** Variant umuman bo'lmasa ko'rinadigan izoh. */
    emptyText: string
}

/**
 * Bir nechta qiymat tanlash (o'qituvchining kurslari). `Field` ishlatilmaydi:
 * u `<label>` — ichida bir nechta checkbox bo'lsa sarlavhani bosish birinchisini
 * belgilab qo'yardi. Shuning uchun `fieldset` + `legend`.
 */
export function CheckboxGroup({ legend, options, value, onChange, emptyText }: CheckboxGroupProps) {
    function toggle(id: string) {
        onChange(value.includes(id) ? value.filter((item) => item !== id) : [...value, id])
    }

    return (
        <fieldset className="flex min-w-0 flex-col gap-1.5">
            <legend className="mb-1.5 text-sm font-medium text-fg">{legend}</legend>
            {options.length === 0 ? (
                <p className="text-sm text-fg-muted">{emptyText}</p>
            ) : (
                <div className="flex flex-wrap gap-2">
                    {options.map((option) => {
                        const checked = value.includes(option.value)
                        return (
                            <label
                                key={option.value}
                                className={cn(
                                    'inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors',
                                    checked
                                        ? 'border-brand bg-brand/10 text-fg'
                                        : 'border-border-strong bg-surface-card text-fg-muted hover:text-fg'
                                )}
                            >
                                <input
                                    type="checkbox"
                                    className="accent-brand"
                                    checked={checked}
                                    onChange={() => toggle(option.value)}
                                />
                                {option.label}
                            </label>
                        )
                    })}
                </div>
            )}
        </fieldset>
    )
}
