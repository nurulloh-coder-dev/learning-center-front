import { useT } from '@/shared/i18n'
import { formatDate, formatTime } from '@/shared/lib'
import type { RoomConflictDto } from '@/shared/types'

/**
 * "Bu xona shu vaqtda band" ogohlantirishi. Saqlashni TO'XTATMAYDI:
 * administrator eski guruh yangisi boshlanishidan oldin tugashini bilishi mumkin.
 * Guruh va o'qituvchi nomi backenddan — tarjima qilinmaydi.
 */
export function RoomConflictNotice({ conflicts }: { conflicts: RoomConflictDto[] }) {
    const { t } = useT()
    if (conflicts.length === 0) return null

    return (
        <div role="status" className="rounded-lg border border-warning/40 bg-warning-soft px-3 py-2.5 text-sm text-warning-fg">
            <p className="font-medium">{t('group.roomConflict.title')}</p>
            <ul className="mt-1.5 flex flex-col gap-1.5">
                {conflicts.map((conflict) => (
                    <li key={conflict.groupId} className="rounded-md bg-surface-card/60 px-2.5 py-1.5 text-fg">
                        <span className="font-medium">{conflict.groupName}</span>
                        {conflict.teacherName && <span className="text-fg-muted"> · {conflict.teacherName}</span>}
                        <span className="block text-xs text-fg-muted">
                            {t(`group.dayType.${conflict.dayType}`)}, {formatTime(conflict.startTime)}–
                            {formatTime(conflict.endTime)}
                            {conflict.startDate && ` · ${t('group.roomConflict.since', { date: formatDate(conflict.startDate) })}`}
                        </span>
                    </li>
                ))}
            </ul>
            <p className="mt-1.5 text-xs">{t('group.roomConflict.hint')}</p>
        </div>
    )
}
