import { useState } from 'react'
import { useT } from '@/shared/i18n'
import { Button, Input } from '@/shared/ui'
import { emptyWord, move, newKey, type ContentDraft, type VocabWordDraft } from '../lib/contentDraft'
import { errorsAt } from './draftErrorText'
import { AddRowButton, FieldError, RowControls, TextArea, Toggle } from './EditorBits'
import type { EditorProps } from './editorProps'

type VocabDraft = Extract<ContentDraft, { type: 'VOCAB_PACK' }>

/**
 * Lug'at: so'zlar ro'yxati. Har so'z — bitta ixcham kartochka: yuqorida so'zning
 * o'zi, pastida tarjimalar. Ko'p so'zni bir yo'la qo'shish uchun "ro'yxatdan
 * qo'shish" — har qator "so'z; o'zbekcha; ruscha; inglizcha; transkripsiya".
 */
export function VocabEditor({ draft, errors, onChange, onActive, onAdded }: EditorProps<VocabDraft>) {
    const { t } = useT()
    const [bulkOpen, setBulkOpen] = useState(false)
    const [bulk, setBulk] = useState('')

    const setItems = (items: VocabWordDraft[]) => onChange({ ...draft, items })
    const patch = (key: string, field: keyof VocabWordDraft, value: string) =>
        setItems(draft.items.map((i) => (i.key === key ? { ...i, [field]: value } : i)))

    function addBulk() {
        const parsed = bulk
            .split('\n')
            .map((line) => line.split(';').map((s) => s.trim()))
            .filter(([word]) => word)
            .map(([word, uz = '', ru = '', en = '', transcript = '']) => ({
                ...emptyWord(), key: newKey(), word, translationUz: uz, translationRu: ru, translationEn: en, transcript,
            }))
        // Bitta bo'sh so'z turgan bo'lsa (yangi bo'lim), uning o'rniga qo'yamiz.
        const kept = draft.items.filter((i) => i.id || i.word.trim())
        setItems([...kept, ...parsed])
        setBulk('')
        setBulkOpen(false)
    }

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <Toggle checked={draft.withImage} onChange={(withImage) => onChange({ ...draft, withImage })}>
                    {t('hw.vocab.withImage')}
                </Toggle>
                <Button variant="ghost" size="sm" onClick={() => setBulkOpen((v) => !v)}>
                    {t('hw.vocab.bulk')}
                </Button>
            </div>

            {bulkOpen && (
                <div className="rounded-lg border border-border-base bg-surface-muted p-3">
                    <p className="mb-2 text-xs text-fg-muted">{t('hw.vocab.bulkHint')}</p>
                    <TextArea
                        aria-label={t('hw.vocab.bulk')}
                        value={bulk}
                        onChange={(e) => setBulk(e.target.value)}
                        placeholder="der Hund; it; собака; dog; hʊnt"
                        className="font-mono text-xs"
                    />
                    <div className="mt-2 flex justify-end">
                        <Button size="sm" variant="primary" disabled={!bulk.trim()} onClick={addBulk}>
                            {t('hw.vocab.bulkAdd')}
                        </Button>
                    </div>
                </div>
            )}

            {/* Yozilgach placeholder yo'qoladi — qaysi ustun qaysi til ekani shu sarlavhadan ko'rinadi. */}
            <div aria-hidden className="hidden gap-2 pr-28 pl-11 text-xs text-fg-faint sm:grid sm:grid-cols-[2fr_1fr_1fr]">
                <span>{t('hw.vocab.word')} · {t('hw.lang.uz')}</span>
                <span>{t('hw.vocab.transcript')} · {t('hw.lang.ru')}</span>
                <span>{t('hw.vocab.alternative')} · {t('hw.lang.en')}</span>
            </div>
            <ol className="space-y-2">
                {draft.items.map((item, index) => {
                    const name = t('hw.vocab.wordN', { n: index + 1 })
                    return (
                        <li key={item.key} data-block={item.key} onFocusCapture={() => onActive?.(item.key)}
                            className="scroll-mt-4 rounded-lg border border-border-base bg-surface-card p-3">
                            <div className="flex items-start gap-2">
                                <span className="mt-2 w-6 shrink-0 text-right font-mono text-xs text-fg-faint">{index + 1}</span>
                                <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-[2fr_1fr_1fr]">
                                    <Input aria-label={t('hw.vocab.word')} placeholder={t('hw.vocab.word')} value={item.word}
                                        className="font-semibold" onChange={(e) => patch(item.key, 'word', e.target.value)} />
                                    <Input aria-label={t('hw.vocab.transcript')} placeholder={t('hw.vocab.transcript')}
                                        value={item.transcript ?? ''} onChange={(e) => patch(item.key, 'transcript', e.target.value)} />
                                    <Input aria-label={t('hw.vocab.alternative')} placeholder={t('hw.vocab.alternative')}
                                        value={item.acceptedAlternative ?? ''} onChange={(e) => patch(item.key, 'acceptedAlternative', e.target.value)} />
                                    <Input aria-label={t('hw.lang.uz')} placeholder={t('hw.lang.uz')} value={item.translationUz ?? ''}
                                        onChange={(e) => patch(item.key, 'translationUz', e.target.value)} />
                                    <Input aria-label={t('hw.lang.ru')} placeholder={t('hw.lang.ru')} value={item.translationRu ?? ''}
                                        onChange={(e) => patch(item.key, 'translationRu', e.target.value)} />
                                    <Input aria-label={t('hw.lang.en')} placeholder={t('hw.lang.en')} value={item.translationEn ?? ''}
                                        onChange={(e) => patch(item.key, 'translationEn', e.target.value)} />
                                    {draft.withImage && (
                                        <div className="flex items-center gap-2 sm:col-span-3">
                                            {item.imageUrl ? (
                                                <img src={item.imageUrl} alt="" className="size-10 shrink-0 rounded-md border border-border-base object-cover" />
                                            ) : (
                                                <span className="size-10 shrink-0 rounded-md border border-dashed border-border-strong" />
                                            )}
                                            <Input aria-label={t('hw.imageUrl')} placeholder={t('hw.imageUrl')} value={item.imageUrl ?? ''}
                                                onChange={(e) => patch(item.key, 'imageUrl', e.target.value)} />
                                        </div>
                                    )}
                                </div>
                                <RowControls name={name} index={index} count={draft.items.length}
                                    onMove={(d) => setItems(move(draft.items, index, d))}
                                    onRemove={draft.items.length > 1 ? () => setItems(draft.items.filter((i) => i.key !== item.key)) : undefined} />
                            </div>
                            {errorsAt(t, errors, item.key).map((text) => (
                                <FieldError key={text}>{text}</FieldError>
                            ))}
                        </li>
                    )
                })}
            </ol>
            <AddRowButton onClick={() => {
                const word = emptyWord()
                setItems([...draft.items, word])
                onAdded?.(word.key)
            }}>{t('hw.vocab.addWord')}</AddRowButton>
        </div>
    )
}
