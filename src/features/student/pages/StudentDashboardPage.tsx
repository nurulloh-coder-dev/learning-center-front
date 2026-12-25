import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useMe } from '@/shared/hooks'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { AppShell, Button, Card, CardDescription, CardHeader, CardTitle, EmptyState, ErrorBox, Panel } from '@/shared/ui'
import { space } from '@/shared/ui/themeClasses'
import type { MonthOption } from '../components/AttendanceList'
import { BalanceCard } from '../components/BalanceCard'
import { GroupAttendanceSection } from '../components/GroupAttendanceSection'
import { ProfileHeader } from '../components/ProfileHeader'
import { StudentInfoSection } from '../components/StudentInfoSection'
import { useMyAttendance } from '../hooks/useMyAttendance'
import { useMyGroups } from '../hooks/useMyGroups'
import { useMyStudentRecord } from '../hooks/useMyStudentRecord'

/**
 * O'quvchi paneli.
 *
 * Balans butun o'quvchiga tegishli, guruhga emas: to'lovlar `Student.balance`
 * ga qo'shilib boradi. Manfiy son qarzni bildiradi.
 */
export function StudentDashboardPage() {
    const { t } = useT()
    const { signOut } = useAuth()
    const session = useSession()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()

    // Bo'sh satr = "hali tanlanmagan"; bunda ro'yxatdagi birinchi guruh olinadi.
    const [pickedGroupId, setPickedGroupId] = useState('')
    const [month, setMonth] = useState<MonthOption>('1')

    const { data: me, isLoading, error } = useMe(session.token)

    const groupsQuery = useMyGroups(session.token)
    const groups = useMemo(() => groupsQuery.data ?? [], [groupsQuery.data])

    // Tanlangan guruh ro'yxatdan tushib qolsa, birinchisiga o'tamiz — o'quvchi
    // bitta guruhda bo'lsa bu qiymat o'zi shu guruh bo'lib qoladi.
    const selectedGroupId = groups.some((group) => group.id === pickedGroupId)
        ? pickedGroupId
        : (groups[0]?.id ?? '')
    const selectedGroup = groups.find((group) => group.id === selectedGroupId)

    const { data: student, error: studentError } = useMyStudentRecord(session.token)
    const attendanceQuery = useMyAttendance(session.token, selectedGroupId, Number(month))

    return (
        <AppShell
            subtitle={t('student.role')}
            onSignOut={signOut}
            token={session.token}
            theme={theme}
            toggleTheme={toggleTheme}
            mainClassName={cn('flex flex-col', space.section)}
        >
            {isLoading && <Panel className="py-8 text-center text-sm text-fg-muted">{t('common.loading')}</Panel>}

            {error != null && <ErrorBox>{errorMessage(error)}</ErrorBox>}

            {!isLoading && me && <ProfileHeader user={me} group={selectedGroup} />}

            {!isLoading && me && studentError != null && (
                <EmptyState title={t('student.notFound')} description={t('student.notFoundHint')} />
            )}

            {/* Telefonda tartib: balans, guruh, ma'lumotlar. Kompyuterda guruh chapda keng turadi. */}
            <div className={cn('grid items-start lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr]', space.section)}>
                <BalanceCard student={student ?? null} />

                <Card className="lg:col-span-2 lg:col-start-1 lg:row-span-3 lg:row-start-1">
                    <CardTitle>{t('student.groupAttendanceSection')}</CardTitle>
                    <GroupAttendanceSection
                        groups={groups}
                        selectedGroupId={selectedGroupId}
                        selectedGroup={selectedGroup}
                        onSelectGroup={setPickedGroupId}
                        groupsLoading={groupsQuery.isLoading}
                        groupsError={groupsQuery.error}
                        attendanceEntries={attendanceQuery.entries}
                        attendanceLoading={attendanceQuery.isLoading}
                        month={month}
                        onMonthChange={setMonth}
                    />
                </Card>

                <Card>
                    <CardTitle>{t('student.infoSection')}</CardTitle>
                    <StudentInfoSection parentPhone={student?.parentPhone} birthDate={me?.birthDate} />
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('student.settingsSection')}</CardTitle>
                        <CardDescription>{t('student.settingsHint')}</CardDescription>
                    </CardHeader>
                    <div className="flex flex-wrap gap-2 *:flex-1">
                        <Button onClick={() => navigate('/settings')}>{t('nav.settings')}</Button>
                        <Button variant="danger" onClick={signOut}>
                            {t('common.signOut')}
                        </Button>
                    </div>
                </Card>
            </div>
        </AppShell>
    )
}
