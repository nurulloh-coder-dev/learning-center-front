import { useState } from 'react'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { Button, ErrorBox } from '@/shared/ui'
import type { AttemptDto, StudentContent } from '@/shared/types'
import { useSubmitAttempt } from '../../hooks/useAssignment'
import { useContentRunner } from '../../hooks/useContentRunner'
import { ProgressBar } from '../ProgressBar'
import { GapStep } from './GapStep'
import { McStep } from './McStep'
import { ResultView } from './ResultView'
import { VocabStepView } from './VocabStepView'

/**
 * Bitta bo'limni bajarish oynasi: tepada "3 / 12" va chiziq, o'rtada sahifa,
 * pastda Orqaga / Keyingi. Oxirgi sahifada "Tugatish" — bo'lim bitta so'rov bilan topshiriladi.
 */
export function ContentRunner({ token, assignmentId, content, lang, title, onExit, onNext }: {
    token: string
    assignmentId: string
    content: StudentContent
    lang: string
    title: string
    onExit: () => void
    onNext?: () => void
}) {
    const { t } = useT()
    const run = useContentRunner(content)
    const submit = useSubmitAttempt(token)
    const [result, setResult] = useState<AttemptDto | null>(null)
    const [confirm, setConfirm] = useState(false)
    const percent = Math.round(((run.step + 1) / run.total) * 100)
    // Ogohlantirish faqat javobsiz savol qolganicha turadi — hammasi to'lsa o'zi yo'qoladi.
    const warn = confirm && run.unanswered > 0

    function finish() {
        if (content.type !== 'VOCAB_PACK' && run.unanswered > 0 && !warn) return setConfirm(true)
        setConfirm(false)
        submit.mutate(
            { assignmentId, contentId: content.id, answers: run.payload() },
            { onSuccess: (dto) => dto && setResult(dto) },
        )
    }

    const stepLabel = run.steps ? t(`hw.exercise.${run.steps[run.step].exercise}`) : t('hw.pageN', { n: run.step + 1 })

    return (
        <section aria-label={title} className="mx-auto flex max-w-3xl flex-col">
            <header className="mb-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                    <button type="button" onClick={onExit} className="text-sm font-medium text-fg-muted hover:text-fg">
                        ← {t('hw.do.toList')}
                    </button>
                    <span className="font-mono text-sm text-fg-muted">
                        {result ? t('hw.result.title') : `${stepLabel} · ${run.step + 1} / ${run.total}`}
                    </span>
                </div>
                <h2 className="font-display text-xl font-semibold text-fg">{title}</h2>
                <ProgressBar className="mt-3" value={result ? 100 : percent} label={t('hw.do.progress')} />
            </header>

            <div className="min-h-[45vh] rounded-card border border-border-base bg-surface-card p-4 shadow-xs sm:p-6">
                {result ? (
                    <ResultView content={content} result={result} answers={run.answers} />
                ) : content.type === 'MULTIPLE_CHOICE' ? (
                    <McStep page={content.pages[run.step]} answers={run.answers} onAnswer={run.setAnswer} />
                ) : content.type === 'GAP_FILLING' ? (
                    <GapStep key={run.step} page={content.pages[run.step]} answers={run.answers} onAnswer={run.setAnswer} />
                ) : run.steps ? (
                    <VocabStepView key={run.step} step={run.steps[run.step]} items={content.items} lang={lang}
                        answers={run.answers} onAnswers={run.setMany} />
                ) : null}
            </div>

            {submit.error && <div className="mt-3"><ErrorBox>{errorMessage(submit.error)}</ErrorBox></div>}
            {warn && (
                <p role="alert" className="mt-3 rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning-fg">
                    {t('hw.do.unanswered', { count: run.unanswered })}
                </p>
            )}

            <footer className="sticky bottom-0 mt-4 flex items-center justify-between gap-3 bg-surface py-3">
                {result ? (
                    <>
                        <Button variant="secondary" onClick={() => { setResult(null); submit.reset(); run.restart() }}>{t('hw.result.retry')}</Button>
                        <Button variant="primary" onClick={onNext ?? onExit}>{onNext ? t('hw.result.next') : t('hw.do.toList')}</Button>
                    </>
                ) : (
                    <>
                        <Button variant="secondary" disabled={run.step === 0} onClick={() => { setConfirm(false); run.back() }}>{t('common.back')}</Button>
                        {run.isLast ? (
                            <Button variant="success" disabled={!run.stepDone || submit.isPending} onClick={finish}>
                                {submit.isPending ? t('common.saving') : warn ? t('hw.do.finishAnyway') : t('hw.do.finish')}
                            </Button>
                        ) : (
                            <Button variant="primary" disabled={!run.stepDone} onClick={run.next}>{t('hw.do.next')}</Button>
                        )}
                    </>
                )}
            </footer>
        </section>
    )
}
