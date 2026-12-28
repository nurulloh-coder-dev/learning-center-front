import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { AttemptDto, StudentContent } from '@/shared/types'
import { splitStudentText } from '../../lib/gapSyntax'
import { exercisesFor, vocabKey } from '../../lib/vocabSteps'

const Mark = ({ ok }: { ok: boolean | undefined }) => (
    <span className={cn('grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold',
        ok ? 'bg-success-soft text-success-fg' : 'bg-danger-soft text-danger-fg')}>
        {ok ? '✓' : '✕'}
    </span>
)

/**
 * Topshirilgandan keyingi natija: har savol yoki bo'shliq yashil/qizil. To'g'ri javob
 * ko'rsatilmaydi (backend ham bermaydi) — o'quvchi qayta urinishda o'zi topadi.
 */
export function ResultView({ content, result, answers }: { content: StudentContent; result: AttemptDto; answers: Record<string, string> }) {
    const { t } = useT()
    const r = result.results
    return (
        <div className="space-y-5">
            <div className="flex items-center gap-4 rounded-card bg-surface-muted p-4">
                <span className={cn('grid size-16 shrink-0 place-items-center rounded-full font-display text-xl font-bold',
                    result.correctPercentage === 100 ? 'bg-success text-fg-inverted' : result.correctPercentage >= 50 ? 'bg-accent-soft text-accent-fg' : 'bg-warning-soft text-warning-fg')}>
                    {result.correctPercentage}%
                </span>
                <div>
                    <p className="font-semibold text-fg">{result.correctPercentage === 100 ? t('hw.result.perfect') : t('hw.result.done')}</p>
                    <p className="text-sm text-fg-muted">{t('hw.result.attempt', { n: result.attemptCount })}</p>
                </div>
            </div>

            {content.type === 'MULTIPLE_CHOICE' && (
                <ol className="space-y-2">
                    {content.pages.flatMap((p) => p.questions).map((q, i) => {
                        const chosen = answers[q.id]
                        return (
                            <li key={q.id} className="flex items-start gap-3 rounded-lg border border-border-base p-3">
                                <Mark ok={r[q.id]} />
                                <div className="min-w-0">
                                    <p className="font-medium text-fg">{i + 1}. {q.question}</p>
                                    <p className="text-sm text-fg-muted">
                                        {chosen ? t('hw.result.yourAnswer', { answer: q.options[Number(chosen)] ?? '' }) : t('hw.result.noAnswer')}
                                    </p>
                                </div>
                            </li>
                        )
                    })}
                </ol>
            )}

            {content.type === 'GAP_FILLING' && content.pages.map((page) => (
                <div key={page.id} className="space-y-1 rounded-lg border border-border-base p-3 text-[15px] leading-9 text-fg">
                    {splitStudentText(page.text).map((parts, li) => (
                        <p key={li}>
                            {parts.map((part, pi) => {
                                if (part.kind === 'text') return <span key={pi}>{part.value}</span>
                                const key = `${page.id}:${part.index}`
                                return (
                                    <span key={pi} className={cn('mx-0.5 rounded-md px-2 py-0.5 font-medium',
                                        r[key] ? 'bg-success-soft text-success-fg' : 'bg-danger-soft text-danger-fg line-through decoration-1')}>
                                        {answers[key] || '___'}
                                    </span>
                                )
                            })}
                        </p>
                    ))}
                </div>
            ))}

            {content.type === 'VOCAB_PACK' && (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-fg-muted">
                                <th className="py-2 pr-3 font-medium">{t('hw.vocab.word')}</th>
                                {exercisesFor(content.withImage).map((ex) => (
                                    <th key={ex} className="px-2 py-2 text-center font-medium">{t(`hw.exercise.${ex}`)}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {content.items.map((item) => (
                                <tr key={item.id} className="border-t border-border-base">
                                    <td className="py-2 pr-3 font-semibold text-fg">{item.word}</td>
                                    {exercisesFor(content.withImage).map((ex) => (
                                        <td key={ex} className="px-2 py-2"><span className="flex justify-center"><Mark ok={r[vocabKey(item.id, ex)]} /></span></td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
