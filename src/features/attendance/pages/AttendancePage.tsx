import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useAttendanceRecords, useGroupInfo } from '@/shared/hooks'
import { useT } from '@/shared/i18n'
import { downloadCsv, generateCsv, formatDate } from '@/shared/lib'
import { AppShell, AttendanceTable, Button, EmptyState, ErrorBox, SegmentedControl, Select, type PastLessonColumn } from '@/shared/ui'
import { AttendancePrintModal } from '../components/AttendancePrintModal'
import { DraftBar } from '../components/DraftBar'
import { PrintIcon } from '../components/PrintIcon'
import { useAttendanceDraft, type AttendanceDraftInitial } from '../hooks/useAttendanceDraft'
import { useAttendanceGroupOptions } from '../hooks/useAttendanceGroupOptions'
import { useGroupStudents } from '../hooks/useGroupStudents'
import { useSubmitAttendance } from '../hooks/useSubmitAttendance'
import { buildAttendanceCsvColumns } from '../lib/attendanceCsv'
import type { AttendanceStatus, LessonDto } from '@/shared/types'

/** Dashboard'dan `navigate('/attendance', { state })` orqali keladigan yuk. */
interface AttendanceRouteState {
    activeLesson?: LessonDto | null
    groupId?: string
}

/** Oy tanlagich qiymati — `fetchMonthlyAttendance` ning `previousMonths` iga to'g'ridan-to'g'ri o'tadi. */
type MonthOption = '1' | '2' | '3'

export function AttendancePage() {
    const { t } = useT()
    const session = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()
    const location = useLocation()

    const state = (location.state ?? null) as AttendanceRouteState | null
    const activeLesson = state?.activeLesson ?? null

    // Menyudan kirilganda `state` bo'lmaydi — ilgari groupId bo'sh qolib,
    // "o'quvchi yo'q" chiqardi. Endi guruh tanlanadi; hech biri tanlanmagan
    // bo'lsa birinchisi. Faol dars bo'lsa guruh dashboard'dan keladi va qat'iy.
    const [pickedGroupId, setPickedGroupId] = useState(state?.groupId ?? '')
    const groupOptions = useAttendanceGroupOptions(session.token, session.role)
    const groupId = pickedGroupId || groupOptions.options[0]?.value || ''

    const [month, setMonth] = useState<MonthOption>('1')
    const [isPrintModalOpen, setIsPrintModalOpen] = useState(false)
    // O'tgan darslardan biri qayta tahrirlanayotgan bo'lsa shu yerda turadi.
    const [editingColumn, setEditingColumn] = useState<PastLessonColumn | null>(null)

    const studentsQuery = useGroupStudents(session.token, groupId, session.role)
    const recordsQuery = useAttendanceRecords(session.token, groupId, Number(month))
    const groupInfoQuery = useGroupInfo(session.token, groupId)
    const students = studentsQuery.students
    const plannedLessonCount = groupInfoQuery.data?.groupDto?.level?.lessonCount
    const groupName = groupInfoQuery.data?.groupDto?.name || activeLesson?.group?.name || groupId

    const pastColumns = useMemo<PastLessonColumn[]>(
        () =>
            recordsQuery.records.map((record) => ({
                lessonId: record.id,
                lessonTitle: record.lessonTitle,
                date: record.date,
                attendanceMap: record.attendanceStudentMap ?? {},
            })),
        [recordsQuery.records]
    )

    // Tahrirlash rejimida qoralama shu "soxta dars" ustida ochiladi — id si
    // xuddi tahrirlanayotgan yozuvniki bilan bir xil, shuning uchun jadval
    // uni o'sha ustunning o'zida ko'rsatadi (yangi ustun qo'shilmaydi).
    const effectiveActiveLesson: LessonDto | null = editingColumn
        ? { id: editingColumn.lessonId, topic: editingColumn.lessonTitle, lessonDate: editingColumn.date }
        : activeLesson

    const editingInitial = useMemo<AttendanceDraftInitial | null>(() => {
        if (!editingColumn) return null
        const statuses: Record<string, AttendanceStatus> = {}
        const reasons: Record<string, string> = {}
        Object.entries(editingColumn.attendanceMap).forEach(([studentId, entry]) => {
            statuses[studentId] = entry.status
            if (entry.reason) reasons[studentId] = entry.reason
        })
        return { statuses, reasons }
    }, [editingColumn])

    const draft = useAttendanceDraft(students, effectiveActiveLesson, editingInitial)
    const submit = useSubmitAttendance(session.token, () => {
        if (editingColumn) {
            setEditingColumn(null)
        } else {
            draft.clearDraft()
            navigate('/')
        }
    })

    function handleGroupChange(nextGroupId: string) {
        // Tahrirlanayotgan ustun eski guruhniki — yangi guruhga o'tmasin.
        setEditingColumn(null)
        setPickedGroupId(nextGroupId)
    }

    function handleEditPastLesson(column: PastLessonColumn) {
        // Sarlavhaga qayta bosilsa — tahrirlashdan chiqadi (bekor qilish).
        setEditingColumn((current) => (current?.lessonId === column.lessonId ? null : column))
    }

    function handleFinish() {
        const payload = draft.toPayload()
        if (!payload) return
        if (editingColumn) {
            submit.mutate({ id: editingColumn.lessonId, students: payload.students })
        } else {
            submit.mutate({ lessonId: payload.lessonId, students: payload.students })
        }
    }

    function handleExportCsv() {
        if (students.length === 0) return
        const columns = buildAttendanceCsvColumns(t, pastColumns, draft.draft)
        const filename = `attendance-${groupName || 'export'}-${formatDate(new Date().toISOString())}.csv`
        downloadCsv(generateCsv(students, columns), filename)
    }

    const isLoading = groupOptions.isLoading || studentsQuery.isLoading || recordsQuery.isLoading
    const failure = submit.error ?? groupOptions.error ?? studentsQuery.error ?? recordsQuery.error
    const hasNoGroup = !isLoading && groupId === ''

    return (
        <AppShell
            subtitle={t('attendance.title')}
            onSignOut={signOut}
            token={session.token}
            theme={theme}
            toggleTheme={toggleTheme}
            actions={
                <>
                    <Button size="sm" onClick={handleExportCsv} disabled={isLoading || students.length === 0}>
                        {t('common.exportCsv')}
                    </Button>
                    <Button size="sm" onClick={() => setIsPrintModalOpen(true)} disabled={isLoading || students.length === 0} className="gap-1.5">
                        <PrintIcon />
                        {t('common.print')}
                    </Button>
                    <Button size="sm" onClick={() => navigate('/')}>
                        ← {t('attendance.backToDashboard')}
                    </Button>
                </>
            }
        >
            {/* Filtrlar sahifa ichida, sarlavhada emas: u yerda joy yo'q — profil
                ikkinchi qatorga tushardi. */}
            <div className="mb-4 flex flex-wrap items-center gap-3">
                {!activeLesson && groupOptions.options.length > 0 && (
                    <Select
                        aria-label={t('attendance.groupLabel')}
                        className="w-full sm:w-72"
                        options={groupOptions.options}
                        value={groupId}
                        onChange={(event) => handleGroupChange(event.target.value)}
                    />
                )}
                <SegmentedControl<MonthOption>
                    label={t('attendance.monthFilter')}
                    value={month}
                    onChange={setMonth}
                    options={[
                        { value: '1', label: t('attendance.monthCurrent') },
                        { value: '2', label: t('attendance.monthPrevious') },
                        { value: '3', label: t('attendance.monthTwoAgo') },
                    ]}
                />
            </div>

            {failure && (
                <div className="mb-5">
                    <ErrorBox>{errorMessage(failure)}</ErrorBox>
                </div>
            )}

            {isLoading && <p className="font-mono text-sm text-fg-faint">{t('common.loading')}</p>}

            {hasNoGroup && <EmptyState title={t('attendance.noGroups')} description={t('attendance.noGroupsHint')} />}

            {!isLoading && !hasNoGroup && students.length === 0 && (
                <EmptyState
                    title={t('attendance.noStudents')}
                    description={t('attendance.noStudentsHint')}
                />
            )}

            {!isLoading && students.length > 0 && (
                <>
                    {pastColumns.length > 0 && (
                        <p className="mb-2 font-mono text-xs text-fg-faint">
                            {t('attendance.pastLessons', { count: pastColumns.length })}
                        </p>
                    )}

                    {draft.hasDraft && (
                        <DraftBar
                            counts={draft.counts}
                            statuses={draft.statuses}
                            isSubmitting={submit.isPending}
                            onFinish={handleFinish}
                            finishLabel={editingColumn ? t('attendance.save') : undefined}
                        />
                    )}

                    <AttendanceTable
                        students={students}
                        pastColumns={pastColumns}
                        draft={draft.draft}
                        onStatusChange={draft.setStatus}
                        onEditPastLesson={handleEditPastLesson}
                        plannedLessonCount={plannedLessonCount}
                    />

                    {isPrintModalOpen && (
                        <AttendancePrintModal
                            students={students}
                            pastColumns={pastColumns}
                            draft={draft.draft}
                            groupName={groupName || '—'}
                            monthLabel={
                                month === '1'
                                    ? t('attendance.monthCurrent')
                                    : month === '2'
                                      ? t('attendance.monthPrevious')
                                      : t('attendance.monthTwoAgo')
                            }
                            onClose={() => setIsPrintModalOpen(false)}
                        />
                    )}
                </>
            )}
        </AppShell>
    )
}
