import { useT } from '@/shared/i18n'
import type { StudentDto } from '@/shared/types'
import { text } from '../../lib/dashboardTheme'
import { ATTENTION_BELOW, CRITICAL_BELOW, type AttentionItem } from '../../lib/needsAttention'
import { cn } from '../../lib/utils'
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card'

/** Karta grafik bo'yidan oshmasin; qolganlari jadvalda baribir bor. */
const VISIBLE = 4

interface AttentionCardProps {
    items: AttentionItem[]
    /** Shu oyda biror dars belgilanganmi — "muammo yo'q" bilan "ma'lumot yo'q" boshqa narsa. */
    hasRecords: boolean
    isLoading: boolean
    onSelect: (student: StudentDto) => void
    className?: string
}

/** Davomati past o'quvchilar, eng yomonidan. Bosilsa o'quvchi oynasi ochiladi. */
export function AttentionCard({ items, hasRecords, isLoading, onSelect, className }: AttentionCardProps) {
    const { t } = useT()
    const hidden = items.length - VISIBLE
    const emptyText = hasRecords ? t('teacher.attentionEmpty') : t('teacher.attentionNoData')

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>{t('teacher.attentionTitle')}</CardTitle>
                <CardDescription>{t('teacher.attentionHint', { limit: ATTENTION_BELOW })}</CardDescription>
            </CardHeader>
            {items.length === 0 ? (
                <p className={text.body}>{isLoading ? '···' : emptyText}</p>
            ) : (
                <ul className="flex flex-col gap-1">
                    {items.slice(0, VISIBLE).map(({ student, rate, missed }) => {
                        const critical = rate < CRITICAL_BELOW
                        return (
                            <li key={student.id}>
                                <button
                                    type="button"
                                    onClick={() => onSelect(student)}
                                    className="-mx-2 flex w-[calc(100%+1rem)] cursor-pointer flex-col gap-1 rounded-xl p-2 text-left hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-brand"
                                >
                                    <span className="flex justify-between gap-2 text-sm font-medium text-fg">
                                        <span className="truncate">{student.userDto?.fullName || '—'}</span>
                                        <span className="tabular-nums">{rate}%</span>
                                    </span>
                                    <progress
                                        value={rate}
                                        max={100}
                                        aria-hidden="true"
                                        className={cn(
                                            'h-1 w-full appearance-none overflow-hidden rounded-full bg-surface-muted [&::-webkit-progress-bar]:bg-surface-muted',
                                            critical
                                                ? '[&::-moz-progress-bar]:bg-danger [&::-webkit-progress-value]:bg-danger'
                                                : '[&::-moz-progress-bar]:bg-warning [&::-webkit-progress-value]:bg-warning'
                                        )}
                                    />
                                    <span className={text.caption}>{t('teacher.attentionMissed', { count: missed })}</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}
            {hidden > 0 && <p className={text.caption}>{t('teacher.attentionMore', { count: hidden })}</p>}
        </Card>
    )
}
