import { useCallback, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { showErrorToast } from '@/shared/ui'
import type { LeadDto } from '@/shared/types'
import { endContactingLead, startContactingLead } from '../api/leadsApi'
import { applyContactEvent, type Contactors, type LeadChangeEvent } from '../lib/contacting'

/**
 * "Bog'lanish" va "Tugatish" amallari.
 *
 * 409 (`lead.being.contacted` — boshqa xodim allaqachon gaplashyapti) uchun
 * backend matnining o'zi ko'rsatiladi, `lead.versionConflict` emas: bu
 * versiya to'qnashuvi emas. Har ikkala holatda ro'yxat yangilanadi — kim
 * gaplashayotgani darhol ko'rinsin.
 */
export function useLeadContacting(token: string) {
    const client = useQueryClient()
    const [contactors, setContactors] = useState<Contactors>({})
    const onLeadChanged = useCallback((event: LeadChangeEvent) => setContactors((current) => applyContactEvent(current, event)), [])
    const invalidate = () => void client.invalidateQueries({ queryKey: ['lead'] })
    const options = {
        meta: { toast: false },
        onSuccess: invalidate,
        onError: (error: unknown) => {
            showErrorToast(error)
            invalidate()
        },
    }
    const start = useMutation({ mutationFn: (lead: LeadDto) => startContactingLead(token, lead.id, lead.version), ...options })
    const end = useMutation({ mutationFn: (lead: LeadDto) => endContactingLead(token, lead.id), ...options })
    return {
        start: (lead: LeadDto) => start.mutate(lead),
        end: (lead: LeadDto) => end.mutate(lead),
        contactors,
        onLeadChanged,
        busyId: (start.isPending ? start.variables?.id : end.isPending ? end.variables?.id : undefined) ?? null,
    }
}
