import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { AppShell, Button, ErrorBox, Pagination, SearchInput, Select } from '@/shared/ui'
import { HomeworkRow } from '../components/HomeworkRow'
import { useCourseOptions, useHomeworkList } from '../hooks/useHomework'

/** O'qituvchining uy vazifalari ombori: kurs, daraja va nom bo'yicha saralanadi. */
export function HomeworkListPage() {
    const { t } = useT()
    const session = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()
    const [courseId, setCourseId] = useState('')
    const [levelId, setLevelId] = useState('')
    const [title, setTitle] = useState('')
    const [page, setPage] = useState(0)

    const courses = useCourseOptions(session.token).data ?? []
    const list = useHomeworkList(session.token, { courseId: courseId || undefined, levelId: levelId || undefined, title, page })
    const levels = courses.find((c) => c.id === courseId)?.levels ?? []
    const allLevels = courses.flatMap((c) => c.levels)
    const rows = list.data?.content ?? []
    const filtered = !!(courseId || levelId || title.trim())

    return (
        <AppShell subtitle={t('hw.title')} onSignOut={signOut} token={session.token} theme={theme} toggleTheme={toggleTheme}
            actions={<Button variant="primary" size="sm" onClick={() => navigate('/homework/new')}>{t('hw.new')}</Button>}>
            <header className="mb-5">
                <h1 className="font-display text-2xl font-semibold text-fg">{t('hw.title')}</h1>
                <p className="mt-1 text-sm text-fg-muted">{t('hw.subtitle')}</p>
            </header>

            <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_1fr_1.4fr]">
                <Select aria-label={t('hw.meta.course')} value={courseId} placeholder={t('hw.list.allCourses')}
                    options={courses.map((c) => ({ value: c.id, label: c.name }))}
                    onChange={(e) => { setCourseId(e.target.value); setLevelId(''); setPage(0) }} />
                <Select aria-label={t('hw.meta.level')} value={levelId} placeholder={t('hw.list.allLevels')} disabled={!courseId}
                    options={levels.map((l) => ({ value: l.id, label: l.name }))}
                    onChange={(e) => { setLevelId(e.target.value); setPage(0) }} />
                <SearchInput aria-label={t('hw.list.search')} placeholder={t('hw.list.search')} value={title}
                    onChange={(e) => { setTitle(e.target.value); setPage(0) }} />
            </div>

            {list.error ? (
                <ErrorBox>{errorMessage(list.error)}</ErrorBox>
            ) : list.isLoading ? (
                <p className="text-sm text-fg-muted">{t('common.loading')}</p>
            ) : rows.length === 0 ? (
                <div className="rounded-card border border-dashed border-border-strong px-6 py-12 text-center">
                    <p className="text-base font-semibold text-fg">{filtered ? t('hw.list.noMatch') : t('hw.list.empty')}</p>
                    {!filtered && <p className="mx-auto mt-1.5 max-w-md text-sm text-fg-muted">{t('hw.list.emptyHint')}</p>}
                    {!filtered && (
                        <div className="mt-5">
                            <Button variant="primary" size="sm" onClick={() => navigate('/homework/new')}>{t('hw.new')}</Button>
                        </div>
                    )}
                </div>
            ) : (
                <>
                    <ul className="space-y-2">
                        {rows.map((hw) => (
                            <li key={hw.id}>
                                <HomeworkRow homework={hw} onOpen={() => navigate(`/homework/${hw.id}`)}
                                    courseName={courses.find((c) => c.id === hw.courseId)?.name ?? '—'}
                                    levelName={allLevels.find((l) => l.id === hw.levelId)?.name ?? '—'} />
                            </li>
                        ))}
                    </ul>
                    {(list.data?.totalPages ?? 0) > 1 && (
                        <div className="mt-4">
                            <Pagination page={page} totalPages={list.data?.totalPages ?? 0}
                                totalElements={list.data?.totalElements ?? 0} onPageChange={setPage} />
                        </div>
                    )}
                </>
            )}
        </AppShell>
    )
}
