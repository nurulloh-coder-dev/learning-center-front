import { Link } from 'react-router-dom'
import { useT } from '@/shared/i18n'
import { BackIcon, Button } from '@/shared/ui'

interface CourseHeaderProps {
    name: string
    onRename: () => void
    onDelete: () => void
    isDeleting: boolean
}

/** Kurs sahifasining boshi: orqaga havola, nomi va kursning o'ziga oid amallar. */
export function CourseHeader({ name, onRename, onDelete, isDeleting }: CourseHeaderProps) {
    const { t } = useT()
    return (
        <header className="mb-6">
            <Link
                to="/courses"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-base bg-surface-card pr-3 pl-2.5 text-sm font-medium text-fg-muted transition-colors hover:bg-surface-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
                <BackIcon size={16} />
                {t('course.title')}
            </Link>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0">
                    <h1 className="truncate font-display text-2xl font-semibold text-fg">{name}</h1>
                    <p className="mt-1 text-sm text-fg-muted">{t('course.levelsHint')}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button variant="ghost" size="sm" onClick={onRename}>
                        {t('course.rename')}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={onDelete} disabled={isDeleting}>
                        {t('course.delete')}
                    </Button>
                </div>
            </div>
        </header>
    )
}
