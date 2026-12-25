import type { ReactNode } from 'react'
import { CardTitle } from './Card'

interface PanelToolbarProps {
    title: ReactNode
    /** Qidiruv, filtr va amal tugmalari — telefonda sarlavha ostiga tushadi. */
    children?: ReactNode
}

/** Ro'yxat kartasining tepasi: chapda sarlavha, o'ngda qidiruv va tugmalar. */
export function PanelToolbar({ title, children }: PanelToolbarProps) {
    return (
        <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{title}</CardTitle>
            {children && <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">{children}</div>}
        </header>
    )
}
