import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { AppShell, Button, ErrorBox } from '@/shared/ui'
import { CourseCard } from '../components/CourseCard'
import type { CourseLanguage } from '@/shared/types'
import { CourseFormModal } from '../components/CourseFormModal'
import { useCourseMutations, useCourses } from '../hooks/useCourses'

/** Kurslar — kartalar. Darajalar kurs ichida (`CourseDetailPage`) boshqariladi. */
export function CoursesPage() {
    const { t } = useT()
    const session = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()

    const courses = useCourses(session.token)
    const { create } = useCourseMutations(session.token)
    const [isCreating, setIsCreating] = useState(false)

    function openCreate() {
        create.reset()
        setIsCreating(true)
    }

    function handleCreate(name: string, language: CourseLanguage | null) {
        // Yangi kursga darhol kiriladi — keyingi qadam baribir daraja qo'shish.
        create.mutate({ name, language }, { onSuccess: (course) => course && navigate(`/courses/${course.id}`) })
    }

    const list = courses.data ?? []

    return (
        <AppShell
            subtitle={t('course.title')}
            onSignOut={signOut}
            token={session.token}
            theme={theme}
            toggleTheme={toggleTheme}
            actions={
                <Button variant="primary" size="sm" onClick={openCreate}>
                    {t('course.new')}
                </Button>
            }
        >
            <header className="mb-6">
                <h1 className="font-display text-2xl font-semibold text-fg">{t('course.title')}</h1>
                <p className="mt-1 text-sm text-fg-muted">{t('course.subtitle')}</p>
            </header>

            {courses.error ? (
                <ErrorBox>{t('course.loadFailed', { message: errorMessage(courses.error) })}</ErrorBox>
            ) : courses.isLoading ? (
                <p className="text-sm text-fg-muted">{t('common.loading')}</p>
            ) : list.length === 0 ? (
                <div className="rounded-card border border-dashed border-border-strong px-6 py-12 text-center">
                    <p className="text-base font-semibold text-fg">{t('course.empty')}</p>
                    <p className="mx-auto mt-1.5 max-w-md text-sm text-fg-muted">{t('course.emptyHint')}</p>
                    <div className="mt-5">
                        <Button variant="primary" size="sm" onClick={openCreate}>
                            {t('course.new')}
                        </Button>
                    </div>
                </div>
            ) : (
                <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {list.map((course) => (
                        <li key={course.id} className="min-w-0">
                            <CourseCard course={course} />
                        </li>
                    ))}
                </ul>
            )}

            {isCreating && (
                <CourseFormModal
                    mode="create"
                    isSaving={create.isPending}
                    error={create.error}
                    onSubmit={handleCreate}
                    onClose={() => setIsCreating(false)}
                />
            )}
        </AppShell>
    )
}
