import { useTheme } from '@/app/providers/useTheme'
import { LOCALE_LABELS, LOCALES, useT } from '@/shared/i18n'
import { Brand, SegmentedControl, ThemeToggle } from '@/shared/ui'
import { LoginForm } from '../components/LoginForm'
import type { Locale } from '@/shared/i18n'
import type { Session } from '@/shared/types'

/**
 * Kirish sahifasi — oddiy, kartasiz: markazda bitta forma.
 *
 * Ilgari o'ngda bezak ustuni (nurlar, iqtibos) bor edi; yorug' rejimda uning
 * foni oq bo'lib, oq iqtibos umuman ko'rinmasdi. Foydalanuvchi qarori:
 * "kartalar kerak emas, oddiy bo'lsin" — bezak olib tashlandi.
 *
 * Til tanlagichi ATAYLAB shu yerda: foydalanuvchi hali tizimga kirmagan,
 * ya'ni Sozlamalarga o'ta olmaydi — tilni kirishdan oldin tanlay olishi kerak.
 */
export function LoginPage({ onLoggedIn }: { onLoggedIn: (session: Session) => void }) {
    const { t, locale, setLocale } = useT()
    const { theme, toggleTheme } = useTheme()

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 py-10">
            <div className="w-full max-w-sm">
                <div className="mb-10 flex items-center justify-between gap-3">
                    <Brand subtitle={t('auth.brand')} className="min-w-0" />
                    <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                </div>

                <h1 className="mb-2 text-3xl font-semibold tracking-tight text-fg">{t('auth.headline')}</h1>
                <p className="mb-7 text-fg-muted">{t('auth.subtitle')}</p>

                <LoginForm onLoggedIn={onLoggedIn} />

                <div className="mt-8 border-t border-border-base pt-6">
                    <SegmentedControl<Locale>
                        label={t('settings.language')}
                        value={locale}
                        onChange={setLocale}
                        options={LOCALES.map((code) => ({ value: code, label: LOCALE_LABELS[code] }))}
                    />
                </div>
            </div>
        </div>
    )
}
