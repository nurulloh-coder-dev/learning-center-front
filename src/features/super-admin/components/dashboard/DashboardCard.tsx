import type { ReactNode } from 'react'
import { Card, CardDescription, CardHeader, CardTitle } from '@/shared/ui'

interface DashboardCardProps {
    title: string
    subtitle?: string
    action?: ReactNode
    className?: string
    children: ReactNode
}

/** Dashboard kartasi: sarlavha, ixtiyoriy tugma, kontent. */
export function DashboardCard({ title, subtitle, action, className, children }: DashboardCardProps) {
    return (
        <Card className={className}>
            <div className="flex items-start justify-between gap-2">
                <CardHeader className="min-w-0">
                    <CardTitle>{title}</CardTitle>
                    {subtitle && <CardDescription>{subtitle}</CardDescription>}
                </CardHeader>
                {action}
            </div>
            {children}
        </Card>
    )
}
