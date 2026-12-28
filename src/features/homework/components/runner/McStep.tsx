import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { StudentChoicePage } from '@/shared/types'

/**
 * Test sahifasi: tepada material (matn, rasm, audio — qaysi biri bo'lsa), pastida savollar.
 * Variantlar aralashtirilmaydi: yuboriladigan qiymat — variantning asl o'rni.
 */
export function McStep({ page, answers, onAnswer }: {
    page: StudentChoicePage
    answers: Record<string, string>
    onAnswer: (key: string, value: string) => void
}) {
    const { t } = useT()
    const hasMaterial = page.passage || page.imageUrl || page.audioUrl
    return (
        <div className={cn('grid gap-5', page.passage && 'lg:grid-cols-2')}>
            {hasMaterial && (
                <div className="space-y-3">
                    {page.imageUrl && <img src={page.imageUrl} alt="" className="max-h-72 w-full rounded-lg border border-border-base object-contain" />}
                    {page.audioUrl && <audio controls src={page.audioUrl} className="w-full" aria-label={t('hw.do.audio')} />}
                    {page.passage && (
                        <div className="max-h-[60vh] overflow-y-auto rounded-lg border border-border-base bg-surface-muted p-4 text-[15px] leading-7 whitespace-pre-line text-fg">
                            {page.passage}
                        </div>
                    )}
                </div>
            )}
            <ol className="space-y-5">
                {page.questions.map((q, qi) => (
                    <li key={q.id}>
                        <fieldset>
                            <legend className="mb-2 font-semibold text-fg">
                                <span className="mr-1.5 text-fg-faint">{qi + 1}.</span>
                                {q.question}
                            </legend>
                            <div className="grid gap-2">
                                {q.options.map((option, i) => {
                                    const chosen = answers[q.id] === String(i)
                                    return (
                                        <label key={i}
                                            className={cn('flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-[15px] transition-colors',
                                                chosen ? 'border-accent bg-accent-soft font-medium text-accent-fg' : 'border-border-base bg-surface-card text-fg hover:bg-surface-hover')}>
                                            <input type="radio" name={q.id} checked={chosen} onChange={() => onAnswer(q.id, String(i))}
                                                className="peer sr-only" />
                                            <span className={cn('grid size-7 shrink-0 place-items-center rounded-full border font-mono text-xs peer-focus-visible:ring-2 peer-focus-visible:ring-accent/40',
                                                chosen ? 'border-accent bg-accent text-fg-inverted' : 'border-border-strong text-fg-muted')}>
                                                {String.fromCharCode(65 + i)}
                                            </span>
                                            {option}
                                        </label>
                                    )
                                })}
                            </div>
                        </fieldset>
                    </li>
                ))}
            </ol>
        </div>
    )
}
