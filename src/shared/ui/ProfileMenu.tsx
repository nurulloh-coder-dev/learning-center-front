import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMe } from '@/shared/hooks'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { Role } from '@/shared/types'
import type { TranslationKey } from '@/shared/i18n'
import { Avatar } from './Avatar'
import { SettingsIcon, SignOutIcon } from './icons'
import { LocaleSwitch } from './LocaleSwitch'

/** Rolni tarjima kalitiga o'giradi — har bo'limda o'z `<bo'lim>.role` kaliti bor. */
const ROLE_LABEL_KEY: Record<Role, TranslationKey> = {
    DEVELOPER: 'superAdmin.developerRole',
    SUPER_ADMIN: 'superAdmin.role',
    ADMINISTRATOR: 'admin.role',
    TEACHER: 'teacher.role',
    STUDENT: 'student.role',
}

interface ProfileMenuProps {
    token: string
    onSignOut: () => void
    /** `false` — telefondagi til tanlagich ham chiqmaydi (`AppShell` dagi bilan bir xil). */
    showLocaleSwitch?: boolean
}

/**
 * O'ng yuqori burchakdagi profil menyusi: sozlamalar va chiqish.
 *
 * Tema endi tepa panelda alohida tugma (kompasdagidek) — tez-tez bosiladi,
 * menyu ichida yashirinmasin. Telefonda tepa panelda til tanlagichga joy
 * yo'q, shuning uchun u shu menyuga tushadi.
 */
export function ProfileMenu({ token, onSignOut, showLocaleSwitch = true }: ProfileMenuProps) {
    const { t } = useT()
    const navigate = useNavigate()
    const { data: me } = useMe(token)
    const [open, setOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!open) return

        function handlePointerDown(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setOpen(false)
            }
        }
        function handleKey(event: KeyboardEvent) {
            if (event.key === 'Escape') setOpen(false)
        }

        document.addEventListener('mousedown', handlePointerDown)
        document.addEventListener('keydown', handleKey)
        return () => {
            document.removeEventListener('mousedown', handlePointerDown)
            document.removeEventListener('keydown', handleKey)
        }
    }, [open])

    return (
        <div className="relative" ref={containerRef}>
            <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label={t('nav.menu')}
                className="flex cursor-pointer items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
                {/* Namunadagidek ism va lavozim avatar yonida — kompyuterda.
                    Ism backenddan, tarjima qilinmaydi. */}
                {me?.fullName && (
                    <span className="hidden flex-col items-end leading-tight lg:flex">
                        <span className="max-w-40 truncate text-sm font-medium text-fg">{me.fullName}</span>
                        {me.role && <span className="mt-0.5 text-xs text-fg-muted">{t(ROLE_LABEL_KEY[me.role])}</span>}
                    </span>
                )}
                <Avatar name={me?.fullName} src={me?.imageUrl} />
            </button>

            {open && (
                <div
                    role="menu"
                    // Fon to'liq: tepa panelning o'zida `backdrop-blur` bor, ichki
                    // blur ishlamaydi va dark rejimda orqadagi matn ko'rinib qolardi.
                    className="absolute top-[calc(100%+0.5rem)] right-0 z-40 w-60 rounded-xl border border-border-base bg-surface-card p-2 shadow-[var(--shadow-pop)]"
                >
                    <div className="flex items-center gap-2.5 px-2 py-2">
                        <Avatar name={me?.fullName} src={me?.imageUrl} />
                        <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-fg">{me?.fullName || '—'}</p>
                            <p className="truncate text-xs text-fg-muted">
                                {me?.role ? t(ROLE_LABEL_KEY[me.role]) : ''}
                            </p>
                        </div>
                    </div>

                    <div className="my-1.5 border-t border-border-base" />

                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            setOpen(false)
                            navigate('/settings')
                        }}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm text-fg-muted hover:bg-surface-hover"
                    >
                        <SettingsIcon />
                        {t('nav.settings')}
                    </button>

                    {showLocaleSwitch && (
                        <div className="px-2 py-2 sm:hidden">
                            <LocaleSwitch />
                        </div>
                    )}

                    <div className="my-1.5 border-t border-border-base" />

                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            setOpen(false)
                            onSignOut()
                        }}
                        className={cn(
                            'flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm text-danger-fg',
                            'hover:bg-danger hover:text-white'
                        )}
                    >
                        <SignOutIcon />
                        {t('common.signOut')}
                    </button>
                </div>
            )}
        </div>
    )
}
