import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useSession } from '@/app/providers/useAuth'
import { canManageHomework } from './routeAccess'

/**
 * Vazifalar omboriga kirish — rol emas, `HOMEWORK_MANAGEMENT` ruxsati bo'yicha.
 * `RequireRole` kabi bu ham HIMOYA EMAS, faqat qulaylik: tekshiruv backendda.
 */
export function RequireHomeworkManagement({ children }: { children: ReactNode }) {
    const session = useSession()
    if (!canManageHomework(session)) return <Navigate to="/" replace />
    return <>{children}</>
}
