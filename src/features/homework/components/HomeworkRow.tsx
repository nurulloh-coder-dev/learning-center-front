import { useT } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import type { HomeworkDto } from '@/shared/types'
import { CONTENT_STYLE } from './contentTypeStyle'

/** Ro'yxatdagi bitta vazifa: nomi, kurs · daraja va bo'limlari belgisi bilan. Butun qator bosiladi. */
export function HomeworkRow({ homework, courseName, levelName, onOpen }: {
    homework: HomeworkDto
    courseName: string
    levelName: string
    onOpen: () => void
}) {
    const { t } = useT()
    return (
        <button type="button" onClick={onOpen}
            className="flex w-full items-center gap-4 rounded-card border border-border-base bg-surface-card p-4 text-left shadow-xs transition-colors hover:border-accent hover:bg-surface-hover">
            <span className="grid min-w-14 place-items-center rounded-lg bg-surface-muted px-2 py-2 font-mono text-base font-semibold text-fg">
                {homework.title}
            </span>
            <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-fg">{courseName}</span>
                <span className="block truncate text-sm text-fg-muted">{levelName}</span>
            </span>
            <span className="flex shrink-0 flex-wrap justify-end gap-1.5" aria-label={t('hw.list.contents', { count: homework.contents.length })}>
                {homework.contents.map((c) => (
                    <span key={c.id} title={t(`hw.type.${c.type}`)}
                        className={cn('grid h-7 min-w-7 place-items-center rounded-md px-1.5 font-mono text-[11px] font-bold', CONTENT_STYLE[c.type].tile)}>
                        {CONTENT_STYLE[c.type].mark}
                    </span>
                ))}
            </span>
        </button>
    )
}
