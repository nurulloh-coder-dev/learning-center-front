import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useMe } from '@/shared/hooks'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { StudentDto } from '@/shared/types'
import { AppShell, ErrorBox } from '@/shared/ui'
import { space, text } from '@/shared/ui/themeClasses'
import { AttendanceTrendCard } from '../components/dashboard/AttendanceTrendCard'
import { AttentionCard } from '../components/dashboard/AttentionCard'
import { GroupHeader } from '../components/dashboard/GroupHeader'
import { GroupPicker } from '../components/dashboard/GroupPicker'
import { KpiCards } from '../components/dashboard/KpiCards'
import { StudentsCard } from '../components/dashboard/StudentsCard'
import { TodayLessonsCard } from '../components/dashboard/TodayLessonsCard'
import { StartLessonModal } from '../components/StartLessonModal'
import { StudentDetailModal } from '../components/StudentDetailModal'
import { useGroupStats } from '../hooks/useGroupStats'
import { useStartLesson } from '../hooks/useStartLesson'
import { useTeacherDashboard } from '../hooks/useTeacherDashboard'
import { useTodayLessons } from '../hooks/useTodayLessons'
import { attendanceSummary } from '../lib/attendanceSummary'
import { lessonStartWarnings } from '../lib/lessonStartWarning'

export function TeacherDashboardPage() {
    const { t } = useT()
    const { token } = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()
    const { data: me } = useMe(token)
    const { stats } = useGroupStats(token)
    const dashboard = useTeacherDashboard(token)
    const { group, students, columns, activeLesson, selectedGroupId } = dashboard
    // Bir render ichida bitta "hozir" — karta va hisob bir vaqtga qarasin.
    const now = new Date()
    const todayLessons = useTodayLessons(token, dashboard.allGroups, now)

    const [selectedStudent, setSelectedStudent] = useState<StudentDto | null>(null)
    const [isLessonModalOpen, setIsLessonModalOpen] = useState(false)
    const startLesson = useStartLesson(token, (lesson) => {
        dashboard.setActiveLesson(lesson)
        setIsLessonModalOpen(false)
    })

    function studentsNotice() {
        if (dashboard.isLoading) return <p className={text.body}>{t('teacher.loadingGroup')}</p>
        if (dashboard.error) {
            return <ErrorBox>{t('teacher.loadFailed', { message: errorMessage(dashboard.error) })}</ErrorBox>
        }
        if (group && students.length > 0) return undefined

        const hasGroups = dashboard.allGroups.length > 0
        const title = group ? 'teacher.noStudents' : hasGroups ? 'teacher.noGroupSelected' : 'teacher.noGroups'
        return (
            <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-fg">{t(title)}</p>
                {!group && <p className={text.body}>{t(hasGroups ? 'teacher.pickGroup' : 'teacher.noGroupsHint')}</p>}
            </div>
        )
    }

    return (
        <AppShell
            subtitle={t('nav.home')}
            token={token}
            onSignOut={signOut}
            theme={theme}
            toggleTheme={toggleTheme}
            mainClassName={cn('flex flex-col', space.section)}
        >
            {me?.fullName && <p className={text.body}>{t('teacher.welcome', { name: me.fullName })}</p>}

            <KpiCards stats={stats} />

            {dashboard.showGroupPicker && (
                <GroupPicker
                    groups={dashboard.visibleGroups}
                    selectedId={selectedGroupId}
                    onSelect={dashboard.switchGroup}
                    dayFilter={dashboard.dayFilter}
                    onDayFilterChange={dashboard.setDayFilter}
                />
            )}

            <GroupHeader
                group={group}
                activeLesson={activeLesson}
                canStart={Boolean(selectedGroupId)}
                onStart={() => setIsLessonModalOpen(true)}
                onOpenAttendance={() =>
                    // O'quvchilar ro'yxatini davomat ekrani o'zi guruh bo'yicha yuklaydi.
                    navigate('/attendance', { state: { activeLesson, groupId: selectedGroupId } })
                }
            />

            <div className={cn('grid xl:grid-cols-3', space.section)}>
                <AttendanceTrendCard points={dashboard.trend} isLoading={dashboard.isAttendanceLoading} className="xl:col-span-2" />
                <AttentionCard
                    items={dashboard.attention}
                    hasRecords={dashboard.trend.length > 0}
                    isLoading={dashboard.isAttendanceLoading}
                    onSelect={setSelectedStudent}
                />
                <StudentsCard
                    students={students}
                    columns={columns}
                    onSelect={setSelectedStudent}
                    notice={studentsNotice()}
                    className="xl:col-span-2"
                />
                <TodayLessonsCard
                    lessons={todayLessons}
                    selectedId={selectedGroupId}
                    now={now}
                    onSelect={dashboard.switchGroup}
                    className="self-start max-xl:order-first"
                />
            </div>

            {isLessonModalOpen && (
                <StartLessonModal
                    groupName={group?.name}
                    warnings={lessonStartWarnings(
                        group?.timeTable?.dayType,
                        [...columns.map((column) => column.date), activeLesson?.lessonDate],
                        new Date()
                    )}
                    isPending={startLesson.isPending}
                    error={startLesson.error}
                    onSubmit={(topic) => startLesson.mutate({ groupId: selectedGroupId, topic })}
                    onClose={() => setIsLessonModalOpen(false)}
                />
            )}

            {selectedStudent && (
                <StudentDetailModal
                    student={selectedStudent}
                    summary={attendanceSummary(selectedStudent.id, columns)}
                    onClose={() => setSelectedStudent(null)}
                />
            )}
        </AppShell>
    )
}
