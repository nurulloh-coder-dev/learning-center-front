import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'
import { useT } from '@/shared/i18n'
import { formatAmount } from '@/shared/lib'
import { ChartContainer, ChartTooltipCard } from '@/shared/ui/Chart'
import type { MonthRevenueData } from '../../hooks/useMonthlyInvoiceRevenue'
import { DashboardCard } from './DashboardCard'

interface RevenueChartCardProps {
    data: MonthRevenueData[]
    isLoading: boolean
    isError: boolean
    className?: string
}

/** Oylik tushum — silliq egri, `/teacher` dagi davomat grafigi bilan bir uslubda. */
export function RevenueChartCard({ data, isLoading, isError, className }: RevenueChartCardProps) {
    const { t } = useT()

    return (
        <DashboardCard title={t('analytics.revenueDynamics')} subtitle={t('analytics.monthlyInvoiceRevenue')} className={className}>
            <div className="h-72 w-full">
                {isLoading ? (
                    <div className="flex h-full items-center justify-center text-sm text-fg-muted">···</div>
                ) : isError ? (
                    <div className="flex h-full items-center justify-center text-sm text-danger-fg">{t('analytics.error')}</div>
                ) : (
                    <ChartContainer className="h-full">
                        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="var(--color-brand)" stopOpacity={0.24} />
                                    <stop offset="100%" stopColor="var(--color-brand)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="monthLabel" axisLine={false} tickLine={false} tickMargin={8} padding={{ left: 16, right: 16 }} />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                // Standart 60px "1 200 000" ga yetmaydi — boshi qirqilib
                                // "200 000" ko'rinardi va summa 6 baravar kam tuyulardi.
                                width={84}
                                tickFormatter={(val) => formatAmount(val)}
                            />
                            <Tooltip
                                content={({ active, payload }) => {
                                    const point = payload?.[0]?.payload as MonthRevenueData | undefined
                                    if (!active || !point) return null
                                    return (
                                        <ChartTooltipCard>
                                            <p className="text-base font-semibold text-fg">{formatAmount(point.amount)}</p>
                                            <p>{point.monthLabel}</p>
                                        </ChartTooltipCard>
                                    )
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="amount"
                                stroke="var(--color-brand)"
                                strokeWidth={2.5}
                                fill="url(#revenueGradient)"
                                dot={{ r: 4, fill: 'var(--color-surface-card)', stroke: 'var(--color-brand)', strokeWidth: 2 }}
                                activeDot={{ r: 5, fill: 'var(--color-brand)', stroke: 'var(--color-surface-card)', strokeWidth: 2 }}
                            />
                        </AreaChart>
                    </ChartContainer>
                )}
            </div>
        </DashboardCard>
    )
}
