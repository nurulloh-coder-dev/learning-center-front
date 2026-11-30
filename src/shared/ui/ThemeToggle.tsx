import { useT } from '@/shared/i18n'
import { MoonIcon, SunIcon } from './icons'

interface ThemeToggleProps {
    theme?: string
    toggleTheme?: () => void
}

/**
 * Light ↔ dark almashtirgich. Tanlov localStorage'da saqlanadi.
 *
 * Kompasdagidek chegarali kvadrat: tepa panelda til tanlagich bilan bir
 * qatorda turadi va ular bir oilaga o'xshab ko'rinishi kerak.
 */
export function ThemeToggle({ theme, toggleTheme }: ThemeToggleProps) {
    const { t } = useT()
    const isDark = theme === 'dark'
    const label = `${t('nav.theme')}: ${isDark ? t('nav.theme.dark') : t('nav.theme.light')}`

    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={toggleTheme}
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-base bg-surface-card text-fg-muted transition-colors duration-150 hover:bg-surface-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-sm:size-10"
        >
            {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </button>
    )
}
