import { useT } from '@/shared/i18n'

/**
 * "Kurslar › English › A1" — qaysi qadamdaligi va orqaga qaytish. Qadam
 * ko'rsatilmagan bo'lsa (bitta kurs yoki bitta daraja), u bosiladigan emas.
 */
export function StoragePath({ courseName, levelName, onCourses, onLevels }: {
    courseName?: string
    levelName?: string
    onCourses?: () => void
    onLevels?: () => void
}) {
    const { t } = useT()
    const crumbs = [
        { label: t('hw.storage.courses'), onClick: courseName ? onCourses : undefined },
        ...(courseName ? [{ label: courseName, onClick: levelName ? onLevels : undefined }] : []),
        ...(levelName ? [{ label: levelName, onClick: undefined }] : []),
    ]
    return (
        <nav aria-label={t('hw.storage.path')} className="mb-4 flex flex-wrap items-center gap-1.5 text-sm">
            {crumbs.map((c, i) => (
                <span key={i} className="flex items-center gap-1.5">
                    {i > 0 && <span className="text-fg-faint">›</span>}
                    {c.onClick ? (
                        <button type="button" onClick={c.onClick} className="font-medium text-accent hover:underline">{c.label}</button>
                    ) : (
                        <span className={i === crumbs.length - 1 ? 'font-semibold text-fg' : 'text-fg-muted'}>{c.label}</span>
                    )}
                </span>
            ))}
        </nav>
    )
}
