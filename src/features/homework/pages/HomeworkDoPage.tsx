import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth, useSession } from '@/app/providers/useAuth'
import { useTheme } from '@/app/providers/useTheme'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { AppShell, Button, ErrorBox } from '@/shared/ui'
import { AssignmentOverview } from '../components/AssignmentOverview'
import { ContentRunner } from '../components/runner/ContentRunner'
import { useAssignmentView } from '../hooks/useAssignment'

/** O'quvchi vazifani bajaradi: avval bo'limlar ro'yxati, bo'lim tanlansa — o'sha bo'lim oynasi. */
export function HomeworkDoPage() {
    const { t } = useT()
    const session = useSession()
    const { signOut } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()
    const { assignmentId = '' } = useParams()
    const view = useAssignmentView(session.token, assignmentId)
    const [openId, setOpenId] = useState<string | null>(null)

    const data = view.data
    const index = data?.contents.findIndex((c) => c.id === openId) ?? -1
    const open = index >= 0 ? data?.contents[index] : undefined
    const next = data && index >= 0 ? data.contents[index + 1] : undefined
    // Kursda til hali yo'q — brauzer tili ishlatiladi (backend-notes).
    const lang = data?.courseLanguage || navigator.language || 'en-US'

    return (
        <AppShell subtitle={t('hw.do.title')} onSignOut={signOut} token={session.token} theme={theme} toggleTheme={toggleTheme} showLocaleSwitch={false}>
            {view.error && !data ? (
                <div className="mx-auto max-w-2xl space-y-3">
                    <ErrorBox>{errorMessage(view.error)}</ErrorBox>
                    <Button variant="secondary" onClick={() => navigate('/')}>{t('nav.home')}</Button>
                </div>
            ) : !data ? (
                <p className="text-sm text-fg-muted">{t('common.loading')}</p>
            ) : open ? (
                <ContentRunner key={open.id} token={session.token} assignmentId={data.assignmentId} content={open} lang={lang}
                    title={`${data.homeworkTitle} · ${t(`hw.type.${open.type}`)}`}
                    onExit={() => { setOpenId(null); void view.refetch() }}
                    onNext={next ? () => setOpenId(next.id) : undefined} />
            ) : (
                <>
                    <button type="button" onClick={() => navigate('/')} className="mx-auto mb-3 block max-w-2xl text-sm font-medium text-fg-muted hover:text-fg">
                        ← {t('nav.home')}
                    </button>
                    <AssignmentOverview view={data} onOpen={setOpenId} />
                </>
            )}
        </AppShell>
    )
}
