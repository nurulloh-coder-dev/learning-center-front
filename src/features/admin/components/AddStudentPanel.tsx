import { useState } from 'react'
import { useSession } from '@/app/providers/useAuth'
import { useT } from '@/shared/i18n'
import { Button, SearchInput } from '@/shared/ui'
import { entityByKey } from '../config/entities'
import { useEntityList } from '../hooks/useEntityList'

interface AddStudentPanelProps {
    /** Guruhda bor o'quvchilar — qidiruv natijasida ko'rsatilmaydi. */
    enrolledStudentIds: Set<string>
    isFull: boolean
    maxStudents?: number
    isAdding: boolean
    onAdd: (student: { id: string; name: string }) => void
}

/** Guruhda YO'Q o'quvchilarni qidirib qo'shish. */
export function AddStudentPanel({ enrolledStudentIds, isFull, maxStudents, isAdding, onAdd }: AddStudentPanelProps) {
    const { t } = useT()
    const session = useSession()
    const [search, setSearch] = useState('')
    const students = useEntityList(entityByKey('students'), session.token, { page: 0, search })
    const candidates = students.rows.filter((student) => !enrolledStudentIds.has(student.id))
    const hiddenAll = !students.isLoading && students.rows.length > 0 && candidates.length === 0

    return (
        <section aria-labelledby="add-student-title" className="flex min-w-0 flex-col gap-2">
            <h3 id="add-student-title" className="text-sm font-semibold text-fg">
                {t('admin.addStudents')}
            </h3>
            <SearchInput
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('admin.search', { entity: t('entity.students.plural').toLowerCase() })}
            />
            {isFull && (
                <p className="rounded-lg border border-warning/40 bg-warning-soft px-3 py-2 text-sm text-warning-fg">
                    {t('group.add.full', { max: maxStudents ?? 0 })}
                </p>
            )}
            {students.isLoading && <p className="text-sm text-fg-faint">{t('common.loading')}</p>}
            <ul className="flex max-h-[45vh] flex-col overflow-y-auto">
                {candidates.map((student) => {
                    const name = student.userDto?.fullName || '—'
                    return (
                        <li
                            key={student.id}
                            className="flex items-center justify-between gap-3 border-b border-border-base px-2 py-2.5 last:border-b-0"
                        >
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-fg">{name}</p>
                                <p className="truncate font-mono text-xs text-fg-faint">{student.userDto?.phone || '—'}</p>
                            </div>
                            <Button
                                size="sm"
                                variant="primary"
                                aria-label={t('group.add.aria', { name })}
                                disabled={isAdding || isFull}
                                onClick={() => onAdd({ id: student.id, name })}
                            >
                                {t('admin.addToGroup')}
                            </Button>
                        </li>
                    )
                })}
            </ul>
            {hiddenAll && <p className="py-3 text-center text-sm text-fg-muted">{t('group.add.allEnrolled')}</p>}
            {!students.isLoading && students.rows.length === 0 && (
                <p className="py-3 text-center text-sm text-fg-muted">
                    {t('admin.notFound', { entity: t('entity.students.plural').toLowerCase() })}
                </p>
            )}
        </section>
    )
}
