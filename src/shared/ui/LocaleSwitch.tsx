import { LOCALES, useT, type Locale } from '@/shared/i18n'
import { SegmentedControl } from './SegmentedControl'

/**
 * Til tanlagich (UZ / RU / EN).
 *
 * Tepa panelda joy tor — to'liq nom ("O'zbekcha") o'rniga qisqa kod.
 * To'liq nomli variant sozlamalar sahifasida qoladi.
 */
export function LocaleSwitch() {
    const { t, locale, setLocale } = useT()

    return (
        <SegmentedControl<Locale>
            label={t('settings.language')}
            value={locale}
            onChange={setLocale}
            options={LOCALES.map((code) => ({ value: code, label: code.toUpperCase() }))}
        />
    )
}
