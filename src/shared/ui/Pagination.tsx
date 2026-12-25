import { useT } from '@/shared/i18n'
import { Button } from './Button'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'

interface PaginationProps {
    page: number
    totalPages: number
    totalElements: number
    onPageChange: (page: number) => void
}

/** Sahifa raqami 0 dan boshlanadi (Spring Data shunday), ekranda +1 ko'rsatiladi. */
export function Pagination({ page, totalPages, totalElements, onPageChange }: PaginationProps) {
    const { t } = useT()

    return (
        <div className="mt-4 flex flex-nowrap items-center justify-between gap-2 sm:justify-center sm:gap-3">
            <Button size="sm" className="shrink-0" aria-label={t('common.prev')} disabled={page <= 0} onClick={() => onPageChange(Math.max(0, page - 1))}>
                <ChevronLeftIcon />
                <span className="hidden sm:inline">{t('common.prev')}</span>
            </Button>
            <span className="truncate text-center text-xs tabular-nums text-fg-muted">
                {t('common.pageInfo', {
                    page: page + 1,
                    total: Math.max(totalPages, 1),
                    count: totalElements,
                })}
            </span>
            <Button size="sm" className="shrink-0" aria-label={t('common.next')} disabled={page + 1 >= totalPages} onClick={() => onPageChange(page + 1)}>
                <span className="hidden sm:inline">{t('common.next')}</span>
                <ChevronRightIcon />
            </Button>
        </div>
    )
}
