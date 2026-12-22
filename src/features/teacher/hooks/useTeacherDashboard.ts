import { useMemo, useState } from 'react'
import { useAttendanceRecords } from '@/shared/hooks'
import type { LessonDto } from '@/shared/types'
import type { PastLessonColumn } from '@/shared/ui'
import { attendanceTrend } from '../lib/attendanceTrend'
import { canFilterByDayType, groupMatchesFilter, type DayFilter } from '../lib/dayParity'
import { needsAttention } from '../lib/needsAttention'
import { useGroupInfo } from './useGroupInfo'
import { useTeacherGroups } from './useTeacherGroups'

/** O'qituvchi bosh sahifasining holati: qaysi guruh tanlangan va uning shu oydagi davomati. */
export function useTeacherDashboard(token: string) {
    const [dayFilter, setDayFilter] = useState<DayFilter>('all')
    // Bo'sh satr = "hali tanlanmagan"; bunda ro'yxatdagi birinchi guruh olinadi.
    const [pickedGroupId, setPickedGroupId] = useState('')
    const [activeLesson, setActiveLesson] = useState<LessonDto | null>(null)

    const groupsQuery = useTeacherGroups(token)
    const allGroups = useMemo(() => groupsQuery.data ?? [], [groupsQuery.data])

    // Guruh bitta bo'lsa tanlash qatori ortiqcha — nomi pastda sarlavhada bor.
    const showGroupPicker = allGroups.length > 1
    // Filtr faqat backend `dayType` bergandagina foydali — aks holda u
    // hamma guruhni yashirib qo'yardi, shuning uchun umuman ko'rsatilmaydi.
    const showDayFilter = showGroupPicker && canFilterByDayType(allGroups)
    const visibleGroups = useMemo(
        () => (showDayFilter ? allGroups.filter((group) => groupMatchesFilter(group, dayFilter)) : allGroups),
        [allGroups, dayFilter, showDayFilter]
    )

    // Tanlangan guruh filtrdan tushib qolsa, birinchisiga o'tamiz — aks holda
    // ekranda "guruh tanlanmagan" holati qolib ketardi.
    const selectedGroupId = visibleGroups.some((group) => group.id === pickedGroupId)
        ? pickedGroupId
        : (visibleGroups[0]?.id ?? '')

    const groupInfoQuery = useGroupInfo(token, selectedGroupId)
    const students = useMemo(() => groupInfoQuery.data?.studentDto ?? [], [groupInfoQuery.data])

    // Faqat joriy oy — oy tanlash davomat ekranida.
    const recordsQuery = useAttendanceRecords(token, selectedGroupId, 1)
    const { records } = recordsQuery
    const columns = useMemo<PastLessonColumn[]>(
        () =>
            records.map((record) => ({
                lessonId: record.id,
                lessonTitle: record.lessonTitle,
                date: record.date,
                attendanceMap: record.attendanceStudentMap ?? {},
            })),
        [records]
    )
    const trend = useMemo(() => attendanceTrend(columns), [columns])
    const attention = useMemo(() => needsAttention(students, columns), [students, columns])

    function switchGroup(groupId: string) {
        setPickedGroupId(groupId)
        // Yangi guruhda oldingi dars bannerini ko'rsatish noto'g'ri bo'lardi.
        setActiveLesson(null)
    }

    return {
        allGroups,
        visibleGroups,
        showGroupPicker,
        dayFilter: showDayFilter ? dayFilter : undefined,
        setDayFilter,
        selectedGroupId,
        switchGroup,
        group: groupInfoQuery.data?.groupDto,
        students,
        columns,
        trend,
        attention,
        activeLesson,
        setActiveLesson,
        isLoading: groupsQuery.isLoading || groupInfoQuery.isLoading,
        isAttendanceLoading: groupsQuery.isLoading || recordsQuery.isLoading,
        error: groupsQuery.error ?? groupInfoQuery.error,
    }
}
