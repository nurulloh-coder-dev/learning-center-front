import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import type { GroupLevelDto } from '@/shared/types'
import { AppShell, Button, ErrorBox, Panel } from '@/shared/ui'
import type { CourseLanguage } from '@/shared/types'
import { CourseFormModal } from '../components/CourseFormModal'
import { CourseHeader } from '../components/CourseHeader'
import { GroupLevelFormModal } from '../components/GroupLevelFormModal'
import { GroupLevelTable } from '../components/GroupLevelTable'
import { useCourse, useCourseMutations } from '../hooks/useCourses'
import { useLevelEditor } from '../hooks/useLevelEditor'

/** Bitta kurs: nomi va darajalari (qo'shish, tahrirlash, tartib, o'chirish). */
export function CourseDetailPage() {
    const { courseId = '' } = useParams()
    const { t } = useT()
    const session = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()

    const course = useCourse(session.token, courseId)
    const courseMutations = useCourseMutations(session.token)
    const levels = useLevelEditor(session.token, courseId)
    const [isRenaming, setIsRenaming] = useState(false)

    function rename(name: string, language: CourseLanguage | null) {
        courseMutations.update.mutate({ id: courseId, body: { name, language } }, { onSuccess: () => setIsRenaming(false) })
    }

    function deleteCourse() {
        if (!course.data || !confirm(t('course.deleteConfirm', { name: course.data.name }))) return
        courseMutations.remove.mutate(courseId, { onSuccess: () => navigate('/courses') })
    }

    function deleteLevel(row: GroupLevelDto) {
        if (confirm(t('groupLevel.deleteConfirm', { name: row.name }))) levels.remove(row)
    }

    return (
        <AppShell
            subtitle={t('course.title')}
            onSignOut={signOut}
            token={session.token}
            theme={theme}
            toggleTheme={toggleTheme}
            actions={
                course.data && (
                    <Button variant="primary" size="sm" onClick={levels.openCreate}>
                        {t('groupLevel.new')}
                    </Button>
                )
            }
        >
            {course.error ? (
                <ErrorBox>{t('course.loadFailed', { message: errorMessage(course.error) })}</ErrorBox>
            ) : !course.data ? (
                <p className="text-sm text-fg-muted">{t('common.loading')}</p>
            ) : (
                <>
                    <CourseHeader
                        name={course.data.name}
                        onRename={() => {
                            courseMutations.update.reset()
                            setIsRenaming(true)
                        }}
                        onDelete={deleteCourse}
                        isDeleting={courseMutations.remove.isPending}
                    />

                    {/* Darajasi bor kursni backend o'chirmaydi — sababini shu yerda ko'rsatamiz. */}
                    {courseMutations.remove.error != null && (
                        <div className="mb-4">
                            <ErrorBox>{errorMessage(courseMutations.remove.error)}</ErrorBox>
                        </div>
                    )}

                    <Panel>
                        {levels.list.error ? (
                            <ErrorBox>
                                {t('groupLevel.loadFailed', { message: errorMessage(levels.list.error) })}
                            </ErrorBox>
                        ) : (
                            <GroupLevelTable
                                rows={levels.rows}
                                isLoading={levels.list.isLoading}
                                onEdit={levels.openEdit}
                                onDelete={deleteLevel}
                                onMove={levels.move}
                                isReordering={levels.isReordering}
                            />
                        )}
                    </Panel>
                </>
            )}

            {levels.modal && (
                <GroupLevelFormModal
                    key={`${levels.modal.mode}-${levels.modal.row?.id ?? 'new'}`}
                    mode={levels.modal.mode}
                    row={levels.modal.row}
                    initialValues={levels.initialValues}
                    isSaving={levels.isSaving}
                    error={levels.saveError}
                    onSubmit={levels.submit}
                    onClose={levels.closeModal}
                />
            )}

            {isRenaming && course.data && (
                <CourseFormModal
                    mode="edit"
                    initialName={course.data.name}
                    initialLanguage={course.data.language}
                    isSaving={courseMutations.update.isPending}
                    error={courseMutations.update.error}
                    onSubmit={rename}
                    onClose={() => setIsRenaming(false)}
                />
            )}
        </AppShell>
    )
}
