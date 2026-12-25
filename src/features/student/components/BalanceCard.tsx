import { useT } from '@/shared/i18n'
import { cn, formatAmount } from '@/shared/lib'
import { CardTitle, Panel } from '@/shared/ui'
import { text } from '@/shared/ui/themeClasses'
import type { StudentDto } from '@/shared/types'

interface BalanceCardProps {
    /** `null` — o'quvchi kartasi hali kelmagan. */
    student: StudentDto | null
}

/**
 * O'quvchi balansi.
 *
 * Balans butun o'quvchiga tegishli (`Student.balance`), guruhga emas —
 * guruhi yo'q o'quvchi ham o'z balansini ko'rishi kerak. Manfiy son qarzni
 * bildiradi, shuning uchun qizil rangda: birinchi qarashda ko'rinsin.
 */
export function BalanceCard({ student }: BalanceCardProps) {
    const { t } = useT()

    return (
        <Panel>
            <CardTitle>{t('student.balance')}</CardTitle>
            
            {/* Balans hali kelmagan — o'quvchi kartasi yuklanmoqda yoki backend javobi to'liq emas. */}
            {student?.balance === undefined && <p className={cn(text.metric, 'mt-4 text-fg-faint')}>—</p>}

            {student?.balance !== undefined && (
                <p className={cn(text.metric, 'mt-4', student.balance < 0 && 'text-danger-fg')}>
                    {formatAmount(student.balance)}
                </p>
            )}

            <p className={cn(text.caption, 'mt-2')}>{t('student.balanceHint')}</p>
        </Panel>
    )
}
