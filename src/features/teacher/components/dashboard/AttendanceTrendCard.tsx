import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'
import { useT } from '@/shared/i18n'
import { formatDayMonth } from '@/shared/lib'
import type { AttendanceTrendPoint } from '../../lib/attendanceTrend'
import { text } from '@/shared/ui/themeClasses'
import { Card, CardDescription, CardHeader, CardTitle } from '@/shared/ui'
import { ChartContainer, ChartTooltipCard } from '@/shared/ui/Chart'

interface AttendanceTrendCardProps {
    points: AttendanceTrendPoint[]
    isLoading: boolean
    className?: string
}

/** Tanlangan guruhda darsma-dars davomat foizi. */
export function AttendanceTrendCard({ points, isLoading, className }: AttendanceTrendCardProps) {
    const { t, locale } = useT()

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>{t('teacher.trendTitle')}</CardTitle>
                <CardDescription>{t('teacher.trendHint')}</CardDescription>
            </CardHeader>
            {/* Bitta nuqtadan chiziq chiqmaydi — bo'sh grafik o'rniga sababi yoziladi. */}
            {points.length < 2 ? (
                <p className={`${text.body} flex min-h-40 flex-1 items-center justify-center text-center`}>
                    {isLoading ? '···' : t('teacher.trendEmpty')}
                </p>
            ) : (
                <ChartContainer className="h-64">
                    <AreaChart data={points} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="attendanceTrend" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--color-brand)" stopOpacity={0.24} />
                                <stop offset="100%" stopColor="var(--color-brand)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            // Kalit — dars, sana emas: bir kunda ikki dars bo'lsa nuqtalar qo'shilib ketardi.
                            dataKey="lessonId"
                            tickFormatter={(_, index) => formatDayMonth(points[index]?.date, locale)}
                            axisLine={false}
                            tickLine={false}
                            tickMargin={8}
                            padding={{ left: 16, right: 16 }}
                        />
                        <YAxis
                            domain={[0, 100]}
                            ticks={[0, 25, 50, 75, 100]}
                            tickFormatter={(value) => `${value}%`}
                            axisLine={false}
                            tickLine={false}
                            width={44}
                        />
                        <Tooltip
                            content={({ active, payload }) => {
                                const point = payload?.[0]?.payload as AttendanceTrendPoint | undefined
                                if (!active || !point) return null
                                return (
                                    <ChartTooltipCard>
                                        <p className="text-base font-semibold text-fg">{point.rate}%</p>
                                        <p>{t('teacher.trendPresent', { present: point.present, marked: point.marked })}</p>
                                        <p>{[formatDayMonth(point.date, locale), point.lessonTitle].filter(Boolean).join(' · ')}</p>
                                    </ChartTooltipCard>
                                )
                            }}
                        />
                        <Area
                            // `monotone` cho'qqini 100% dan oshirib yubormaydi.
                            type="monotone"
                            dataKey="rate"
                            stroke="var(--color-brand)"
                            strokeWidth={2.5}
                            fill="url(#attendanceTrend)"
                            dot={{ r: 4, fill: 'var(--color-surface-card)', stroke: 'var(--color-brand)', strokeWidth: 2 }}
                            activeDot={{ r: 5, fill: 'var(--color-brand)', stroke: 'var(--color-surface-card)', strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ChartContainer>
            )}
        </Card>
    )
}
