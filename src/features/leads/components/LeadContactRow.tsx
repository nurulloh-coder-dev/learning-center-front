import type { LeadDto } from '@/shared/types'
import { useT } from '@/shared/i18n'
import { isContactedByMe, type Contactors, type Me } from '../lib/contacting'

export interface LeadContactControls {
    /** Kirgan xodim — "meniki"ni aniqlash uchun. */
    me: Me
    /** Oqimdan kelgan leadId → xodim id. */
    contactors: Contactors
    busyId: string | null
    start: (lead: LeadDto) => void
    end: (lead: LeadDto) => void
}

interface LeadContactRowProps extends LeadContactControls {
    lead: LeadDto
}

/**
 * Kartochkadagi "kim gaplashyapti" qatori.
 *
 * Joy doim band (`min-h-8`): suhbat boshlanib-tugaganda kartochka balandligi
 * sakramasin, kanban ustuni "titramasin". Kim gaplashayotgani jonli oqim
 * yangilagan `lastContactedBy` dan olinadi.
 */
export function LeadContactRow({ lead, me, contactors, busyId, start, end }: LeadContactRowProps) {
    const { t } = useT()
    const busy = busyId === lead.id
    const mine = isContactedByMe(lead, me, contactors)

    if (lead.contacting) {
        return (
            <div className="mt-2 flex min-h-8 items-center justify-between gap-2 rounded-lg bg-accent-soft px-2.5 py-1.5" role="status">
                <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-accent-fg">
                    <span className="size-2 shrink-0 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                    <span className="truncate">
                        {mine
                            ? t('lead.contact.you')
                            : t('lead.contact.inProgress', { name: lead.lastContactedBy || t('lead.contact.someone') })}
                    </span>
                </span>
                {mine && (
                    <button
                        type="button"
                        className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-accent-fg hover:bg-accent/15 disabled:opacity-60"
                        disabled={busy}
                        onClick={() => end(lead)}
                    >
                        {t('lead.contact.end')}
                    </button>
                )}
            </div>
        )
    }

    return (
        <div className="mt-2 flex min-h-8 items-center justify-between gap-2">
            <span className="min-w-0 truncate text-xs text-fg-muted">
                {lead.lastContactedBy ? t('lead.contact.last', { name: lead.lastContactedBy }) : ''}
            </span>
            <button
                type="button"
                className="shrink-0 rounded-md border border-accent/40 px-2.5 py-1 text-xs font-semibold text-accent-fg hover:bg-accent-soft disabled:opacity-60"
                disabled={busy}
                onClick={() => start(lead)}
            >
                {t('lead.contact.start')}
            </button>
        </div>
    )
}
