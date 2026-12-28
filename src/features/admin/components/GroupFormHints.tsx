import { useSession } from '@/app/providers/useAuth'
import { useT } from '@/shared/i18n'
import type { TeacherPickerState } from '../hooks/useGroupTeacherOptions'
import { useRoomConflicts } from '../hooks/useRoomConflicts'
import type { FormValues, ModalMode } from '../types'
import { RoomConflictNotice } from './RoomConflictNotice'

function asString(value: unknown): string {
    return typeof value === 'string' ? value : ''
}

/** Xona maydoni ostida: shu vaqtda xonani band qilgan guruhlar (bo'lsa). */
export function GroupRoomConflicts({
    mode,
    values,
    initialValues,
    soleBranchId,
}: {
    mode: ModalMode
    values: FormValues
    initialValues: FormValues
    soleBranchId?: string
}) {
    const session = useSession()
    const conflicts = useRoomConflicts(session.token, {
        branchId: mode === 'create' ? soleBranchId || asString(values.branchId) || undefined : undefined,
        room: asString(values.room),
        dayType: asString(values.dayType),
        startTime: asString(values.startTime),
        endTime: asString(values.endTime),
        excludeGroupId: mode === 'edit' ? asString(initialValues.id) || undefined : undefined,
    })
    return <RoomConflictNotice conflicts={conflicts.data ?? []} />
}

/** O'qituvchi tanlagichi nega yopiq yoki bo'sh ekanini tushuntiradi. */
export function TeacherPickerHint({ state }: { state: TeacherPickerState }) {
    const { t } = useT()
    if (state === 'ready') return null
    const key =
        state === 'needsInput'
            ? 'group.teacherNeedsInput'
            : state === 'loading'
              ? 'group.teacherLoading'
              : 'group.teacherEmpty'
    return <p className="text-xs leading-snug text-fg-muted">{t(key)}</p>
}
