import { describe, expect, it, vi } from 'vitest'
import { useContext } from 'react'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '@/test/renderWithProviders'
import type { Permission } from '@/shared/types'
import { AppNavContext } from '@/shared/ui'
import { AppNavigation } from './AppNavigation'

const { sessionState } = vi.hoisted(() => ({
    sessionState: { role: 'TEACHER', permissions: [] as Permission[] },
}))

vi.mock('@/app/providers/useAuth', () => ({
    useSession: () => ({ token: 't', claims: {}, role: sessionState.role, permissions: sessionState.permissions }),
}))

/** Menyu bandlarini oddiy ro'yxat qilib chiqaradi. */
function Labels() {
    const sections = useContext(AppNavContext)
    return (
        <ul>
            {sections.flatMap((s) => s.items).map((item) => (
                <li key={item.key}>{item.label}</li>
            ))}
        </ul>
    )
}

function renderAs(role: string, permissions: Permission[]) {
    sessionState.role = role
    sessionState.permissions = permissions
    return renderWithProviders(
        <AppNavigation>
            <Labels />
        </AppNavigation>,
    )
}

describe('AppNavigation — vazifalar ombori', () => {
    it('HOMEWORK_MANAGEMENT ruxsati bor o‘qituvchiga ko‘rinadi', () => {
        renderAs('TEACHER', ['HOMEWORK_MANAGEMENT'])
        expect(screen.getByText('Vazifalar ombori')).toBeInTheDocument()
    })

    it('ruxsatsiz administrator va super adminga ko‘rinmaydi', () => {
        renderAs('ADMINISTRATOR', ['LEAD_MANAGEMENT', 'GROUP_MANAGEMENT'])
        expect(screen.queryByText('Vazifalar ombori')).not.toBeInTheDocument()
    })

    it('super admin ham ruxsatsiz ko‘rmaydi', () => {
        renderAs('SUPER_ADMIN', [])
        expect(screen.queryByText('Vazifalar ombori')).not.toBeInTheDocument()
    })
})
