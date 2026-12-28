import { useRef, useState } from 'react'
import { useSession } from '@/app/providers/useAuth'
import { useT } from '@/shared/i18n'
import { Button, Input } from '@/shared/ui'
import { useMediaUpload } from '../hooks/useHomework'
import { audioUrlFor } from '../lib/audioUrls'

/** Backenddagi chegara (`AudioService`) — kattasini yubormasdan to'xtatamiz. */
const MAX_AUDIO_BYTES = 15 * 1024 * 1024

/**
 * Rasm: kichik ko'rinish, "Rasm yuklash" (fayl tanlanadi, kichraytiriladi, yuklanadi) va
 * havola maydoni — tayyor havolani qo'yish ham mumkin bo'lib qoladi.
 */
export function ImageField({ value, onChange }: { value: string; onChange: (url: string) => void }) {
    const { t } = useT()
    const session = useSession()
    const { image } = useMediaUpload(session.token)
    const input = useRef<HTMLInputElement>(null)

    return (
        <div className="flex flex-wrap items-center gap-2">
            {value ? (
                <img src={value} alt="" className="size-10 shrink-0 rounded-md border border-border-base object-cover" />
            ) : (
                <span className="size-10 shrink-0 rounded-md border border-dashed border-border-strong" />
            )}
            <Button size="sm" variant="secondary" disabled={image.isPending} onClick={() => input.current?.click()}>
                {image.isPending ? t('hw.media.uploading') : t('hw.media.uploadImage')}
            </Button>
            <input ref={input} type="file" accept="image/jpeg,image/png" className="sr-only" tabIndex={-1} aria-hidden
                onChange={(e) => {
                    const file = e.target.files?.[0]
                    e.target.value = ''
                    if (file) image.mutate(file, { onSuccess: (dto) => dto && onChange(dto.imageUrl) })
                }} />
            <Input aria-label={t('hw.imageUrl')} placeholder={t('hw.media.orUrl')} value={value} className="min-w-40 flex-1"
                onChange={(e) => onChange(e.target.value)} />
        </div>
    )
}

/**
 * Audio (test sahifasi uchun): "Audio yuklash" — mp3/m4a, 15 MB gacha. Kalit ichki narsa,
 * o'qituvchiga ko'rsatilmaydi; shu oynada yuklangani tinglab ko'rish mumkin.
 */
export function AudioField({ value, onChange }: { value: string; onChange: (key: string) => void }) {
    const { t } = useT()
    const session = useSession()
    const { audio } = useMediaUpload(session.token)
    const input = useRef<HTMLInputElement>(null)
    const [tooBig, setTooBig] = useState(false)
    const url = value ? audioUrlFor(value) : null

    return (
        <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" variant="secondary" disabled={audio.isPending} onClick={() => input.current?.click()}>
                    {audio.isPending ? t('hw.media.uploading') : value ? t('hw.media.replaceAudio') : t('hw.media.uploadAudio')}
                </Button>
                {value && !url && <span className="text-sm text-success-fg">✓ {t('hw.media.audioAttached')}</span>}
                {value && <Button size="sm" variant="ghost" onClick={() => onChange('')}>{t('hw.media.removeAudio')}</Button>}
                <span className="text-xs text-fg-faint">{t('hw.media.audioHint')}</span>
            </div>
            <input ref={input} type="file" accept=".mp3,.m4a,audio/mpeg,audio/mp4,audio/x-m4a" className="sr-only" tabIndex={-1} aria-hidden
                onChange={(e) => {
                    const file = e.target.files?.[0]
                    e.target.value = ''
                    if (!file) return
                    setTooBig(file.size > MAX_AUDIO_BYTES)
                    if (file.size > MAX_AUDIO_BYTES) return
                    audio.mutate(file, { onSuccess: (dto) => dto && onChange(dto.key) })
                }} />
            {tooBig && <p role="alert" className="text-xs text-danger-fg">{t('hw.media.audioTooBig')}</p>}
            {url && <audio controls src={url} className="w-full" aria-label={t('hw.mc.material.audioKey')} />}
        </div>
    )
}
