import { useState, type ReactNode } from 'react'
import { Dialog } from 'radix-ui'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { DraftConfirm, DraftRestoredNotice } from './DraftPrompts'
import { Eyebrow } from './Eyebrow'
import { IconButton } from './IconButton'
import { CloseIcon } from './icons'

/** `useDraft` qaytaradigan holatning modalga kerakli qismi. */
interface ModalDraft {
    isDirty: boolean
    restored: boolean
    discard: () => void
    reset: () => void
}

interface ModalProps {
    /** Sarlavha ustidagi kichik yozuv, masalan "NEW RECORD". */
    eyebrow?: string
    title: ReactNode
    onClose: () => void
    children: ReactNode
    /** Pastdagi tugmalar qatori. */
    footer?: ReactNode
    /** Modalning kenglik klassi (standart: `max-w-md`). */
    maxWidth?: string
    /** Forma qoralamasi (`useDraft`). Berilsa, yozilgan narsa tasodifan yo'qolmaydi. */
    draft?: ModalDraft
}

/**
 * Modal oyna — shadcn/ui `dialog` (Radix): fokus oyna ichida qoladi, orqadagi
 * sahifa aylanmaydi.
 *
 * To'rt xil yopilish yo'li bor: Escape, fon bosilishi, formadagi tugma va
 * burchakdagi ✕ — telefonda fon kichik, uzun formada esa pastdagi tugmagacha
 * aylantirish kerak edi.
 *
 * Qoralama bo'lsa, Escape va fon bosilishi darhol yopmaydi — so'raydi:
 * bular ko'pincha tasodifan bo'ladi. "Bekor qilish" tugmasi esa ongli
 * tanlov, u so'ramasdan o'chiradi (buni forma o'zi qiladi).
 */
export function Modal({ eyebrow, title, onClose, children, footer, maxWidth = 'max-w-md', draft }: ModalProps) {
    const { t } = useT()
    const [confirming, setConfirming] = useState(false)

    function dismiss() {
        // So'rov ochiq turganda yana Escape/fon — "fikrimdan qaytdim", formaga qaytamiz.
        if (confirming) setConfirming(false)
        else if (draft?.isDirty) setConfirming(true)
        else onClose()
    }

    return (
        <Dialog.Root open>
            <Dialog.Portal>
                <Dialog.Overlay
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-5"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) dismiss()
                    }}
                >
                    <Dialog.Content
                        aria-describedby={undefined}
                        onEscapeKeyDown={dismiss}
                        // Fonni yuqoridagi `onClick` boshqaradi. Radix'niki xato
                        // xabarini (`Toaster`) bosishni ham "tashqari" deb hisoblardi.
                        onInteractOutside={(event) => event.preventDefault()}
                        // `autoFocus` li maydon bo'lmasa fokus ✕ ga emas, oynaning o'ziga tushadi.
                        onOpenAutoFocus={(event) => {
                            event.preventDefault()
                            if (event.currentTarget instanceof HTMLElement) event.currentTarget.focus()
                        }}
                        className={cn(
                            'max-h-[88vh] w-full overflow-y-auto rounded-card border border-border-base bg-surface-card p-6 shadow-[var(--shadow-pop)] outline-hidden',
                            maxWidth
                        )}
                    >
                        <div className="mb-5 flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                                <Dialog.Title className="text-lg font-semibold text-fg">{title}</Dialog.Title>
                            </div>
                            {/* Fon bilan bir xil: qoralama bo'lsa avval so'raydi. */}
                            <IconButton label={t('common.close')} onClick={dismiss} className="-mt-1 -mr-2 shrink-0">
                                <CloseIcon />
                            </IconButton>
                        </div>
                        {draft?.restored && <DraftRestoredNotice onReset={draft.reset} />}
                        {children}
                        {footer && <div className="mt-4 flex flex-wrap justify-end gap-2.5">{footer}</div>}
                        {confirming && (
                            <DraftConfirm
                                onDiscard={() => {
                                    draft?.discard()
                                    onClose()
                                }}
                                // Qoralama allaqachon yozib borilgan — faqat yopamiz
                                onKeep={onClose}
                            />
                        )}
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
