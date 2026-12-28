import { useEffect, useRef, useState } from 'react'
import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { Button } from '@/shared/ui'
import type { StudentVocabWord } from '@/shared/types'
import { matchesWord } from '../../lib/normalize'
import { speechRecognizer, transcripts, type Recognizer } from '../../lib/speech'
import { vocabKey } from '../../lib/vocabSteps'

/**
 * Talaffuz: o'quvchi so'zni aytadi, brauzer eshitganini so'z bilan solishtiradi.
 * API yo'q brauzerda (Safari, Firefox) aniq xabar va "o'tkazib yuborish" — bu xato hisoblanadi.
 */
export function PronunciationStep({ word, lang, answers, onAnswers }: {
    word: StudentVocabWord
    lang: string
    answers: Record<string, string>
    onAnswers: (values: Record<string, string>) => void
}) {
    const { t } = useT()
    const key = vocabKey(word.id, 'PRONUNCIATION')
    const Ctor = speechRecognizer()
    const recognizer = useRef<Recognizer | null>(null)
    const [listening, setListening] = useState(false)
    const [failure, setFailure] = useState<string | null>(null)
    const heard = answers[`${key}|input`]
    const verdict = answers[key]

    useEffect(() => () => recognizer.current?.stop(), [])

    function listen() {
        if (!Ctor) return
        const rec = new Ctor()
        rec.lang = lang
        rec.interimResults = false
        rec.maxAlternatives = 5
        rec.onresult = (e) => {
            const all = transcripts(e.results)
            const ok = all.some((text) => matchesWord(text, word.word, word.acceptedAlternative))
            onAnswers({ [key]: String(ok), [`${key}|input`]: all[0] ?? '' })
        }
        rec.onerror = (e) => setFailure(e.error === 'not-allowed' ? t('hw.do.micDenied') : t('hw.do.micError'))
        rec.onend = () => setListening(false)
        recognizer.current = rec
        setFailure(null)
        setListening(true)
        rec.start()
    }

    return (
        <div className="text-center">
            <p className="text-sm text-fg-muted">{t('hw.do.say')}</p>
            <p className="mt-1 font-display text-3xl font-semibold text-fg">{word.word}</p>
            {word.transcript && <p className="mt-1 font-mono text-sm text-fg-muted">[{word.transcript}]</p>}

            {Ctor ? (
                <div className="mt-6 flex flex-col items-center gap-3">
                    <button type="button" onClick={listening ? () => recognizer.current?.stop() : listen}
                        aria-label={listening ? t('hw.do.stop') : t('hw.do.record')}
                        className={cn('grid size-20 place-items-center rounded-full text-3xl text-fg-inverted shadow-md transition-transform active:scale-95',
                            listening ? 'animate-pulse bg-danger' : 'bg-accent')}>
                        🎤
                    </button>
                    <p className="text-sm text-fg-muted">{listening ? t('hw.do.listening') : t('hw.do.tapToSpeak')}</p>
                    {heard !== undefined && verdict && (
                        <p className={cn('rounded-lg px-3 py-1.5 text-sm', verdict === 'true' ? 'bg-success-soft text-success-fg' : 'bg-warning-soft text-warning-fg')}>
                            {t('hw.do.heard', { text: heard || '…' })}
                            {verdict === 'false' && ` · ${t('hw.do.tryAgain')}`}
                        </p>
                    )}
                    {failure && <p className="text-sm text-danger-fg">{failure}</p>}
                </div>
            ) : (
                <p className="mx-auto mt-6 max-w-sm rounded-lg bg-warning-soft px-4 py-3 text-sm text-warning-fg">{t('hw.do.noSpeech')}</p>
            )}

            {verdict !== 'true' && (
                <Button variant="ghost" size="sm" className="mt-4"
                    onClick={() => onAnswers({ [key]: 'false', [`${key}|input`]: '' })}>
                    {verdict === 'false' && !heard ? t('hw.do.skipped') : t('hw.do.skip')}
                </Button>
            )}
        </div>
    )
}
