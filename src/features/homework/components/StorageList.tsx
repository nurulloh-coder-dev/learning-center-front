import { useT } from '@/shared/i18n'
import type { HomeworkDto } from '@/shared/types'
import { Button, SearchInput } from '@/shared/ui'
import { HomeworkRow } from './HomeworkRow'

/** Tanlangan kurs va darajaning vazifalari; qidiruv nom bo'yicha, shu ro'yxat ichida. */
export function StorageList({ items, search, onSearch, onOpen, onNew, courseName, levelName }: {
    items: HomeworkDto[]
    search: string
    onSearch: (value: string) => void
    onOpen: (id: string) => void
    onNew: () => void
    courseName: string
    levelName: string
}) {
    const { t } = useT()
    const searching = !!search.trim()
    return (
        <>
            <div className="mb-4">
                <SearchInput aria-label={t('hw.list.search')} placeholder={t('hw.list.search')} value={search}
                    onChange={(e) => onSearch(e.target.value)} />
            </div>
            {items.length === 0 ? (
                <div className="rounded-card border border-dashed border-border-strong px-6 py-12 text-center">
                    <p className="text-base font-semibold text-fg">{searching ? t('hw.list.noMatch') : t('hw.list.empty')}</p>
                    {!searching && <p className="mx-auto mt-1.5 max-w-md text-sm text-fg-muted">{t('hw.list.emptyHint')}</p>}
                    {!searching && (
                        <div className="mt-5">
                            <Button variant="primary" size="sm" onClick={onNew}>{t('hw.new')}</Button>
                        </div>
                    )}
                </div>
            ) : (
                <ul className="space-y-2">
                    {items.map((hw) => (
                        <li key={hw.id}>
                            <HomeworkRow homework={hw} onOpen={() => onOpen(hw.id)} courseName={courseName} levelName={levelName} />
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}
