import type { ReactNode } from 'react'
import { BookOpenIcon, FolderIcon, LayersIcon, TargetIcon, TeacherIcon, UsersIcon, WalletIcon } from '@/shared/ui'

/** Belgisi bo'lmagan yangi bo'lim qo'shilsa, menyu buzilmaydi — faqat belgisiz chiqadi. */
const NAV_ICON: Record<string, ReactNode> = {
    students: <UsersIcon />,
    teachers: <TeacherIcon />,
    groups: <FolderIcon />,
    lessons: <BookOpenIcon />,
    'group-levels': <LayersIcon />,
    leads: <TargetIcon />,
    payments: <WalletIcon />,
}

/** Bo'lim ikonkasi — umumiy chap menyu (`AppShell` `nav`) uchun. */
export function AdminNavIcon({ navKey }: { navKey: string }) {
    return <>{NAV_ICON[navKey] ?? null}</>
}
