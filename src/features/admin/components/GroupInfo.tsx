import type { ReactNode } from 'react'
import { useT } from '@/shared/i18n'
import { formatDate } from '@/shared/lib'
import type { AdminRow } from '../types'
import { GroupStatusBadge } from './GroupStatusBadge'
import { TimetableCell } from './TimetableCell'

/** Ro'yxatda o'qituvchi `{ id, name }`, to'liq DTO'da esa `userDto` ichida keladi. */
function teacherName(group: AdminRow): string | undefined {
    const teacher = group.teacher
    if (!teacher) return undefined
    if ('userDto' in teacher && teacher.userDto) return teacher.userDto.fullName
    return 'name' in teacher ? teacher.name : undefined
}

function Item({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="min-w-0">
            <dt className="text-xs text-fg-muted">{label}</dt>
            <dd className="mt-0.5 truncate text-sm font-medium text-fg">{children || '—'}</dd>
        </div>
    )
}

/**
 * Guruh haqida qisqa ma'lumot. O'quvchilar soni jadvaldagi eski qiymatdan
 * emas, hozirgi ro'yxatdan olinadi — qo'shilgan o'quvchi darhol hisobga tushsin.
 */
export function GroupInfo({ group, studentCount }: { group: AdminRow; studentCount: number }) {
    const { t } = useT()
    const max = typeof group.maxStudents === 'number' ? group.maxStudents : null
    return (
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-lg border border-border-base bg-surface-muted p-4 sm:grid-cols-4">
            <Item label={t('field.level')}>{group.levelName}</Item>
            <Item label={t('field.teacher')}>{teacherName(group)}</Item>
            <Item label={t('field.days')}>
                <TimetableCell timeTable={group.timeTable} />
            </Item>
            <Item label={t('field.room')}>{group.room}</Item>
            <Item label={t('field.startDate')}>{formatDate(group.startDate)}</Item>
            <Item label={t('field.status')}>
                <GroupStatusBadge status={group.status} />
            </Item>
            <Item label={t('field.studentCount')}>
                {max ? t('group.capacity', { count: studentCount, max }) : String(studentCount)}
            </Item>
        </dl>
    )
}
