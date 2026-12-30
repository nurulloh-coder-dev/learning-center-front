import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { EmptyState, ErrorBox } from '@/shared/ui'
import type { GroupDto, MyAttendanceDto } from '@/shared/types'
import { AttendanceList, type MonthOption } from './AttendanceList'
import { GroupCard } from './GroupCard'

interface GroupAttendanceSectionProps {
    selectedGroup?: GroupDto
    groupsLoading: boolean
    groupsError: unknown
    attendanceEntries: MyAttendanceDto[]
    attendanceLoading: boolean
    month: MonthOption
    onMonthChange: (month: MonthOption) => void
}

/**
 * "Guruhim va davomat" bo'limi — hozirgi guruh kartasi va davomat ro'yxati.
 * Guruh shu yerda emas, tepadagi guruh kartalarida almashtiriladi.
 */
export function GroupAttendanceSection({
    selectedGroup,
    groupsLoading,
    groupsError,
    attendanceEntries,
    attendanceLoading,
    month,
    onMonthChange,
}: GroupAttendanceSectionProps) {
    const { t } = useT()

    return (
        <div>
            <p className="mb-4 text-sm text-fg-muted">{t('student.groupHint')}</p>

            {groupsLoading && (
                <p className="py-4 text-center font-mono text-sm text-fg-faint">{t('common.loading')}</p>
            )}

            {groupsError != null && <ErrorBox>{errorMessage(groupsError)}</ErrorBox>}

            {!groupsLoading && groupsError == null && selectedGroup && <GroupCard group={selectedGroup} />}

            {!groupsLoading && groupsError == null && !selectedGroup && (
                <EmptyState title={t('student.noGroups')} description={t('student.noGroupsHint')} />
            )}

            <div className="mt-5 border-t border-border-base pt-5">
                {selectedGroup ? (
                    <AttendanceList
                        entries={attendanceEntries}
                        isLoading={attendanceLoading}
                        month={month}
                        onMonthChange={onMonthChange}
                    />
                ) : (
                    <EmptyState title={t('student.noGroups')} />
                )}
            </div>
        </div>
    )
}
