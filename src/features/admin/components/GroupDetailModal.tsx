import { useMemo, useState } from 'react'
import { useSession } from '@/app/providers/useAuth'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { Button, ErrorBox, Modal } from '@/shared/ui'
import { useAddEnrollment, useGroupEnrollments, useRemoveEnrollment } from '../hooks/useGroupEnrollments'
import type { AdminRow } from '../types'
import { AddStudentPanel } from './AddStudentPanel'
import { EnrolledStudentList } from './EnrolledStudentList'
import { GroupInfo } from './GroupInfo'

/**
 * Guruh oynasi: ma'lumot, guruhdagi o'quvchilar va yangi o'quvchi qo'shish.
 *
 * Ilgari "qo'shish" tugmasi hamma o'quvchilar ro'yxatida edi va kim guruhda
 * ekanini ko'rib bo'lmasdi; qo'shilgandan keyin ham hech narsa o'zgarmasdi.
 * Endi har bir amal natijasi shu oynaning o'zida ko'rinadi.
 */
export function GroupDetailModal({ group, onClose }: { group: AdminRow; onClose: () => void }) {
    const { t } = useT()
    const session = useSession()
    const enrollments = useGroupEnrollments(session.token, group.id)
    const add = useAddEnrollment(session.token, group.id)
    const remove = useRemoveEnrollment(session.token, group.id)
    // Oxirgi amal natijasi — "Ali qo'shildi" / "Ali chiqarildi".
    const [notice, setNotice] = useState<{ text: string; studentId?: string } | null>(null)

    const list = useMemo(() => enrollments.data ?? [], [enrollments.data])
    const enrolledIds = useMemo(
        () => new Set(list.map((item) => item.studentId).filter((id): id is string => Boolean(id))),
        [list]
    )
    const max = typeof group.maxStudents === 'number' && group.maxStudents > 0 ? group.maxStudents : undefined
    const failure = enrollments.error ?? add.error ?? remove.error

    function handleAdd(student: { id: string; name: string }) {
        setNotice(null)
        add.mutate(student.id, {
            onSuccess: () => setNotice({ text: t('group.add.added', { name: student.name }), studentId: student.id }),
        })
    }

    function handleRemove(enrollmentId: string, reason: string) {
        const name = list.find((item) => item.id === enrollmentId)?.fullName ?? ''
        setNotice(null)
        remove.mutate({ id: enrollmentId, reason }, { onSuccess: () => setNotice({ text: t('group.removed', { name }) }) })
    }

    return (
        <Modal
            eyebrow={t('entity.groups.singular')}
            title={group.name ?? ''}
            onClose={onClose}
            maxWidth="max-w-[min(64rem,96vw)]"
            footer={<Button onClick={onClose}>{t('common.close')}</Button>}
        >
            <div className="flex flex-col gap-5">
                <GroupInfo group={group} studentCount={list.length} />
                {notice && (
                    <p role="status" className="rounded-lg bg-success/10 px-3 py-2 text-sm font-medium text-success-fg">
                        ✓ {notice.text}
                    </p>
                )}
                {failure != null && <ErrorBox>{errorMessage(failure)}</ErrorBox>}
                <div className="grid gap-6 lg:grid-cols-2">
                    <EnrolledStudentList
                        enrollments={list}
                        isLoading={enrollments.isLoading}
                        highlightStudentId={notice?.studentId}
                        isRemoving={remove.isPending}
                        onRemove={handleRemove}
                    />
                    <AddStudentPanel
                        enrolledStudentIds={enrolledIds}
                        isFull={max !== undefined && list.length >= max}
                        maxStudents={max}
                        isAdding={add.isPending}
                        onAdd={handleAdd}
                    />
                </div>
            </div>
        </Modal>
    )
}
