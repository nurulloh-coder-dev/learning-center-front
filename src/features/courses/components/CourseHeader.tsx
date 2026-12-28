import { Link } from 'react-router-dom'
import { useT } from '@/shared/i18n'
import { Button } from '@/shared/ui'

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
            <Link to="/courses" className="text-sm text-fg-muted hover:text-fg">
                <span aria-hidden="true">← </span>
                {t('course.title')}
            </Link>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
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
