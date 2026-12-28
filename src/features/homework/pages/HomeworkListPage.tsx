import { useNavigate } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { AppShell, Button, ErrorBox } from '@/shared/ui'
import { StorageCourses, StorageLevels } from '../components/StorageChoices'
import { StorageList } from '../components/StorageList'
import { StoragePath } from '../components/StoragePath'
import { useHomeworkStorage } from '../hooks/useHomeworkStorage'
import { newHomeworkPath } from '../lib/storagePath'

/** Vazifalar ombori: kurs → daraja → vazifalar (bitta tanlov bo'lsa, qadam o'tkazib yuboriladi). */
export function HomeworkListPage() {
    const { t } = useT()
    const session = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()
    const s = useHomeworkStorage(session.token)
    const newPath = newHomeworkPath(s.course?.id, s.level?.id)

    return (
        <AppShell subtitle={t('hw.title')} onSignOut={signOut} token={session.token} theme={theme} toggleTheme={toggleTheme}
            actions={<Button variant="primary" size="sm" onClick={() => navigate(newPath)}>{t('hw.new')}</Button>}>
            <header className="mb-4">
                <h1 className="font-display text-2xl font-semibold text-fg">{t('hw.title')}</h1>
                <p className="mt-1 text-sm text-fg-muted">{t('hw.subtitle')}</p>
            </header>

            <StoragePath courseName={s.course?.name} levelName={s.level?.name}
                onCourses={s.hasManyCourses ? s.toCourses : undefined}
                onLevels={s.hasManyLevels ? s.toLevels : undefined} />

            {s.error ? (
                <ErrorBox>{errorMessage(s.error)}</ErrorBox>
            ) : s.isLoading ? (
                <p className="text-sm text-fg-muted">{t('common.loading')}</p>
            ) : s.step === 'course' ? (
                <StorageCourses courses={s.courses} onPick={s.pickCourse} />
            ) : s.step === 'level' ? (
                <StorageLevels levels={s.levels} counts={s.countByLevel} onPick={s.pickLevel} />
            ) : (
                <StorageList items={s.items} search={s.search} onSearch={s.setSearch}
                    onOpen={(id) => navigate(`/homework/${id}`)} onNew={() => navigate(newPath)}
                    courseName={s.course?.name ?? '—'} levelName={s.level?.name ?? '—'} />
            )}
        </AppShell>
    )
}
