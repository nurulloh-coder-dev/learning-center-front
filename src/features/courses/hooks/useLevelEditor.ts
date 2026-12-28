import { useMemo, useState } from 'react'
import { formatAmountInput } from '@/shared/lib'
import type { GroupLevelDto } from '@/shared/types'
import type { GroupLevelFormValues } from '../components/GroupLevelFormModal'
import { moveLevel, sortByOrder, toOrderPayload } from '../lib/groupLevelOrder'
import { lessonsPerMonth, toCreateGroupLevelPayload, toUpdateGroupLevelPayload } from '../lib/groupLevelPayload'
import { useGroupLevelMutations, useGroupLevels } from './useGroupLevels'

type LevelModal = { mode: 'create' | 'edit'; row: GroupLevelDto | null }

/**
 * Bitta kursning darajalari: ro'yxat, forma holati va amallar.
 * Sahifa faqat shu hook natijasini ko'rsatadi.
 */
export function useLevelEditor(token: string, courseId: string) {
    const list = useGroupLevels(token, courseId)
    const mutations = useGroupLevelMutations(token)
    const [modal, setModal] = useState<LevelModal | null>(null)

    const rows = useMemo(() => sortByOrder(list.data ?? []), [list.data])

    const initialValues = useMemo<GroupLevelFormValues>(() => {
        const row = modal?.row
        if (!row) {
            // Yangi daraja oxiriga tushadi. Tartib raqami formada so'ralmaydi —
            // kerak bo'lsa jadvaldagi ▲/▼ bilan suriladi.
            const nextOrder = rows.reduce((max, level) => Math.max(max, level.orderNumber ?? 0), 0) + 1
            return { name: '', lessonsPerMonth: '', orderNumber: String(nextOrder), durationInMonths: '', monthlyFee: '' }
        }
        return {
            id: row.id,
            name: row.name,
            lessonsPerMonth: lessonsPerMonth(row.lessonCount, row.durationInMonths),
            orderNumber: String(row.orderNumber ?? ''),
            durationInMonths: String(row.durationInMonths ?? ''),
            // Backend hozircha `MonthlyFee` deb bosh harf bilan qaytarishi mumkin.
            monthlyFee: formatAmountInput(String(row.monthlyFee ?? row.MonthlyFee ?? '')),
        }
    }, [modal, rows])

    function submit(values: GroupLevelFormValues) {
        if (!modal) return
        const close = { onSuccess: () => setModal(null) }
        if (modal.mode === 'create') {
            mutations.create.mutate(toCreateGroupLevelPayload(values, courseId), close)
        } else if (modal.row) {
            mutations.update.mutate({ id: modal.row.id, body: toUpdateGroupLevelPayload(values) }, close)
        }
    }

    function remove(row: GroupLevelDto) {
        // O'chirilgandan keyin qolganlari 1..n qilib qayta raqamlanadi —
        // aks holda tartibda bo'shliq qoladi va yangi daraja noto'g'ri joyga tushadi.
        const remaining = rows.filter((item) => item.id !== row.id)
        mutations.remove.mutate(row.id, {
            onSuccess: () => {
                if (remaining.length > 0) mutations.reorder.mutate(toOrderPayload(remaining))
            },
        })
    }

    function move(row: GroupLevelDto, direction: -1 | 1) {
        const next = moveLevel(rows, row.id, direction)
        if (next !== rows) mutations.reorder.mutate(toOrderPayload(next))
    }

    const saving = modal?.mode === 'create' ? mutations.create : mutations.update

    return {
        list,
        rows,
        modal,
        initialValues,
        openCreate: () => setModal({ mode: 'create', row: null }),
        openEdit: (row: GroupLevelDto) => setModal({ mode: 'edit', row }),
        closeModal: () => setModal(null),
        submit,
        remove,
        move,
        isSaving: saving.isPending,
        saveError: saving.error,
        isReordering: mutations.reorder.isPending,
    }
}
