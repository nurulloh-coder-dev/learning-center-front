import type { ComponentProps } from 'react'
import { Dialog } from 'radix-ui'
import { cn } from '../../lib/utils'

interface SheetProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    /** Ekran o'quvchi uchun nom — matn `t()` dan keladi. */
    title: string
    className?: string
    children: ComponentProps<'div'>['children']
}

/**
 * shadcn/ui `sheet` — chapdan chiqadigan oyna. Fokusni ushlash, Escape va
 * fonni bosib yopish Radix `Dialog` dan.
 */
export function Sheet({ open, onOpenChange, title, className, children }: SheetProps) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-200 starting:opacity-0" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className={cn(
                        'fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col outline-hidden transition-transform duration-200 ease-out starting:-translate-x-full',
                        className
                    )}
                >
                    <Dialog.Title className="sr-only">{title}</Dialog.Title>
                    {children}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
