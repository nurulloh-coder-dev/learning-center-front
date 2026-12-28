import { Navigate, Route, Routes, useMatch } from 'react-router-dom'
import { useAuth } from '@/app/providers/useAuth'
import { AdminDashboardPage } from '@/features/admin/pages/AdminDashboardPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { AttendancePage } from '@/features/attendance/pages/AttendancePage'
import { CourseDetailPage } from '@/features/courses/pages/CourseDetailPage'
import { CoursesPage } from '@/features/courses/pages/CoursesPage'
import { HomeworkDoPage } from '@/features/homework/pages/HomeworkDoPage'
import { HomeworkEditorPage } from '@/features/homework/pages/HomeworkEditorPage'
import { HomeworkListPage } from '@/features/homework/pages/HomeworkListPage'
import { ImportPage } from '@/features/import/pages/ImportPage'
import { LeadReminder } from '@/features/leads/components/LeadReminder'
import { LeadsPage } from '@/features/leads/pages/LeadsPage'
import { PublicLeadFormPage } from '@/features/leads/pages/PublicLeadFormPage'
import { PaymentsPage } from '@/features/payments/pages/PaymentsPage'
import { SettingsPage } from '@/features/settings/pages/SettingsPage'
import { AppNavigation } from './AppNavigation'
import { NotFoundPage } from './NotFoundPage'
import { RequireHomeworkManagement } from './RequireHomeworkManagement'
import { RequirePermission } from './RequirePermission'
import { RequireRole } from './RequireRole'
import { canManageLeads, PAYMENTS_ROLES } from './routeAccess'
import { RoleDashboard } from './RoleDashboard'
import { extraPanels, otherRoleHomes, roleHome } from './roleHome'

/**
 * Ilova marshrutlari.
 *
 * Autentifikatsiya shu yerda yagona joyda tekshiriladi: sessiya bo'lmasa
 * hech qanday himoyalangan marshrut umuman render bo'lmaydi, shuning uchun
 * ichkarida `session` doim mavjud (`useSession` shunga tayanadi).
 *
 * Rol tekshiruvi esa `RequireRole` orqali — qarang o'sha faylning
 * izohidagi ogohlantirish: bu faqat UI qulayligi, backendda hali
 * `@PreAuthorize` yo'q.
 */
export function AppRoutes() {
    const { session, signIn, isRestoring } = useAuth()
    const publicForm = useMatch('/f/:key')

    // Ochiq lid formasi — sessiyadan OLDIN: mijoz tizimga kirmaydi va
    // refresh-token tekshiruvini kutib bo'sh ekran ko'rmasligi kerak.
    if (publicForm) {
        return (
            <Routes>
                <Route path="/f/:key" element={<PublicLeadFormPage />} />
            </Routes>
        )
    }

    // Refresh-token tekshiruvi tugamaguncha bo'sh ekran: aks holda kirgan
    // foydalanuvchi bir lahza login sahifasini ko'rib qoladi.
    if (isRestoring) return null

    if (!session) return <LoginPage onLoggedIn={signIn} />

    return (
        <AppNavigation>
            <Routes>
                <Route
                    path="/attendance"
                    element={
                        <RequireRole roles={['ADMINISTRATOR', 'TEACHER']}>
                            <AttendancePage />
                        </RequireRole>
                    }
                />
                <Route
                    path="/payments"
                    element={
                        <RequireRole roles={[...PAYMENTS_ROLES]}>
                            <RequirePermission permission="INVOICE_MANAGEMENT">
                                <PaymentsPage />
                            </RequirePermission>
                        </RequireRole>
                    }
                />
                <Route
                    path="/courses"
                    element={
                        <RequireRole roles={['ADMINISTRATOR', 'SUPER_ADMIN']}>
                            <CoursesPage />
                        </RequireRole>
                    }
                />
                <Route
                    path="/courses/:courseId"
                    element={
                        <RequireRole roles={['ADMINISTRATOR', 'SUPER_ADMIN']}>
                            <CourseDetailPage />
                        </RequireRole>
                    }
                />
                {/* Vazifalar ombori — faqat HOMEWORK_MANAGEMENT ruxsati borlarga; o'quvchi esa bajaradi. */}
                {['/homework', '/homework/new', '/homework/:homeworkId'].map((path) => (
                    <Route key={path} path={path}
                        element={
                            <RequireHomeworkManagement>
                                {path === '/homework' ? <HomeworkListPage /> : <HomeworkEditorPage />}
                            </RequireHomeworkManagement>
                        }
                    />
                ))}
                <Route
                    path="/homework/do/:assignmentId"
                    element={
                        <RequireRole roles={['STUDENT']}>
                            <HomeworkDoPage />
                        </RequireRole>
                    }
                />
                {/* Darajalar endi kurs ichida — eski havola va xatchoplar kurslarga olib boradi. */}
                <Route path="/group-levels" element={<Navigate to="/courses" replace />} />
                <Route
                    path="/leads"
                    element={
                        <RequireRole roles={['ADMINISTRATOR', 'SUPER_ADMIN']}>
                            <RequirePermission permission="LEAD_MANAGEMENT">
                                <LeadsPage />
                            </RequirePermission>
                        </RequireRole>
                    }
                />
                {/* Excel import — har tur o'z ruxsati bilan (backenddagi @PreAuthorize bilan bir xil). */}
                <Route
                    path="/import/students"
                    element={
                        <RequireRole roles={['ADMINISTRATOR', 'SUPER_ADMIN']}>
                            <RequirePermission permission="STUDENT_MANAGEMENT">
                                <ImportPage kind="students" />
                            </RequirePermission>
                        </RequireRole>
                    }
                />
                <Route
                    path="/import/teachers"
                    element={
                        <RequireRole roles={['ADMINISTRATOR', 'SUPER_ADMIN']}>
                            <RequirePermission permission="TEACHER_MANAGEMENT">
                                <ImportPage kind="teachers" />
                            </RequirePermission>
                        </RequireRole>
                    }
                />
                <Route
                    path="/settings"
                    element={
                        <RequireRole roles={['SUPER_ADMIN', 'ADMINISTRATOR', 'TEACHER', 'STUDENT', 'DEVELOPER']}>
                            <SettingsPage />
                        </RequireRole>
                    }
                />
                {/* Panel rolning o'z manzilida. `/` va `/login` unga yo'naltiradi:
                    ilova ichidagi `navigate('/')` lar ham shu yo'l bilan to'g'ri
                    joyga tushadi (sahifa qayta yuklanmaydi, landing ochilmaydi). */}
                <Route path={roleHome(session.role)} element={<RoleDashboard />} />
                {extraPanels(session.role).includes('/admin') && <Route path="/admin" element={<AdminDashboardPage />} />}
                <Route path="/" element={<Navigate to={roleHome(session.role)} replace />} />
                <Route path="/login" element={<Navigate to={roleHome(session.role)} replace />} />
                {/* Boshqa akkauntga kirilganda manzil eskisicha qoladi — o'z paneliga */}
                {otherRoleHomes(session.role).map((path) => (
                    <Route key={path} path={path} element={<Navigate to={roleHome(session.role)} replace />} />
                ))}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
            {canManageLeads(session) && <LeadReminder token={session.token} />}
        </AppNavigation>
    )
}
