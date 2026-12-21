import { useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { formatMonthShort } from '@/shared/lib/format'
import type { GroupOverviewDto } from '@/shared/types'
import { buildGroupTrend } from '../../lib/groupTrend'
import { chartColor, text } from '../../lib/dashboardTheme'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '../ui/chart'
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group'

const RANGES = [3, 6, 12] as const
type Range = (typeof RANGES)[number]

interface GroupsChartProps {
    groups: GroupOverviewDto[] | undefined
    error: unknown
}

/** dashboard-01 dagi interaktiv area grafik — boshlangan guruhlar va o'quvchilar, oylar bo'yicha. */
export function GroupsChart({ groups, error }: GroupsChartProps) {
    const { t, locale } = useT()
    const [range, setRange] = useState<Range>(12)
    const data = useMemo(() => buildGroupTrend(groups ?? [], range), [groups, range])

    const config = {
        students: { label: t('dashboard.chart.students'), color: chartColor },
        groups: { label: t('dashboard.chart.groups'), color: chartColor },
    } satisfies ChartConfig

    const monthLabel = (value: string) => formatMonthShort(Number(value.slice(5, 7)) - 1, locale)

    return (
        <Card>
            <CardHeader>
                <CardTitle className={text.title}>{t('dashboard.chart.title')}</CardTitle>
                <CardDescription className={text.body}>{t('dashboard.chart.description')}</CardDescription>
                <CardAction>
                    <ToggleGroup
                        type="single"
                        variant="outline"
                        size="sm"
                        value={String(range)}
                        aria-label={t('dashboard.chart.range')}
                        onValueChange={(value) => value && setRange(Number(value) as Range)}
                    >
                        {RANGES.map((months) => (
                            <ToggleGroupItem key={months} value={String(months)} className="px-2">
                                {t('dashboard.chart.months', { count: months })}
                            </ToggleGroupItem>
                        ))}
                    </ToggleGroup>
                </CardAction>
            </CardHeader>
            <CardContent className="px-2 sm:px-6">
                {error ? (
                    <p className={`${text.body} text-danger-fg`}>
                        {t('dashboard.chart.error', { message: errorMessage(error) })}
                    </p>
                ) : (
                    <ChartContainer config={config} className="aspect-auto h-64 w-full">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="fillStudents" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-students)" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="var(--color-students)" stopOpacity={0.05} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={monthLabel} />
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent labelFormatter={(value) => monthLabel(String(value))} indicator="dot" />}
                            />
                            <Area dataKey="students" type="monotone" fill="url(#fillStudents)" stroke="var(--color-students)" />
                            <Area dataKey="groups" type="monotone" fill="none" stroke="var(--color-groups)" strokeDasharray="4 4" />
                        </AreaChart>
                    </ChartContainer>
                )}
            </CardContent>
        </Card>
    )
}
