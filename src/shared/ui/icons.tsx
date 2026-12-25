import {
    ArrowDown,
    ArrowLeft,
    ArrowUp,
    BookOpen,
    Building2,
    CalendarDays,
    ChartColumn,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Eye,
    EyeOff,
    Folder,
    GraduationCap,
    KeyRound,
    Layers,
    LayoutDashboard,
    LogOut,
    Menu,
    Moon,
    Pencil,
    Search,
    Settings,
    ShieldCheck,
    Star,
    Sun,
    Target,
    Trash2,
    UserPlus,
    Users,
    Wallet,
    X,
} from 'lucide-react'

/**
 * Ikonkalar — `lucide-react` (shadcn/ui bilan bir xil to'plam).
 *
 * Komponentlar to'g'ridan-to'g'ri lucide'dan emas, shu yerdan oladi: nom
 * (`TeacherIcon`) ma'noni bildiradi, shaklni bitta joyda almashtirish mumkin.
 */
interface IconProps {
    /** Piksel. */
    size?: number
}

export function StarIcon({ filled = false }: { filled?: boolean }) {
    return <Star size={15} fill={filled ? 'currentColor' : 'none'} aria-hidden="true" />
}

export function UserPlusIcon({ size = 15 }: IconProps) {
    return <UserPlus size={size} aria-hidden="true" />
}

export function BackIcon({ size = 15 }: IconProps) {
    return <ArrowLeft size={size} aria-hidden="true" />
}

export function ArrowUpIcon({ size = 15 }: IconProps) {
    return <ArrowUp size={size} aria-hidden="true" />
}

export function ArrowDownIcon({ size = 15 }: IconProps) {
    return <ArrowDown size={size} aria-hidden="true" />
}

export function EyeIcon({ size = 18 }: IconProps) {
    return <Eye size={size} aria-hidden="true" />
}

export function EyeOffIcon({ size = 18 }: IconProps) {
    return <EyeOff size={size} aria-hidden="true" />
}

export function UsersIcon({ size = 20 }: IconProps) {
    return <Users size={size} aria-hidden="true" />
}

export function TeacherIcon({ size = 20 }: IconProps) {
    return <GraduationCap size={size} aria-hidden="true" />
}

export function FolderIcon({ size = 20 }: IconProps) {
    return <Folder size={size} aria-hidden="true" />
}

export function BookOpenIcon({ size = 20 }: IconProps) {
    return <BookOpen size={size} aria-hidden="true" />
}

export function LayersIcon({ size = 20 }: IconProps) {
    return <Layers size={size} aria-hidden="true" />
}

export function TargetIcon({ size = 20 }: IconProps) {
    return <Target size={size} aria-hidden="true" />
}

export function WalletIcon({ size = 20 }: IconProps) {
    return <Wallet size={size} aria-hidden="true" />
}

export function ChartIcon({ size = 20 }: IconProps) {
    return <ChartColumn size={size} aria-hidden="true" />
}

export function ShieldIcon({ size = 20 }: IconProps) {
    return <ShieldCheck size={size} aria-hidden="true" />
}

export function BuildingIcon({ size = 20 }: IconProps) {
    return <Building2 size={size} aria-hidden="true" />
}

export function SettingsIcon({ size = 20 }: IconProps) {
    return <Settings size={size} aria-hidden="true" />
}

export function SearchIcon({ size = 18 }: IconProps) {
    return <Search size={size} aria-hidden="true" />
}

export function EditIcon({ size = 17 }: IconProps) {
    return <Pencil size={size} aria-hidden="true" />
}

export function TrashIcon({ size = 17 }: IconProps) {
    return <Trash2 size={size} aria-hidden="true" />
}

export function LockResetIcon({ size = 17 }: IconProps) {
    return <KeyRound size={size} aria-hidden="true" />
}

export function SignOutIcon({ size = 20 }: IconProps) {
    return <LogOut size={size} aria-hidden="true" />
}

export function MoonIcon({ size = 20 }: IconProps) {
    return <Moon size={size} aria-hidden="true" />
}

export function SunIcon({ size = 20 }: IconProps) {
    return <Sun size={size} aria-hidden="true" />
}

export function MenuIcon({ size = 20 }: IconProps) {
    return <Menu size={size} aria-hidden="true" />
}

export function CloseIcon({ size = 20 }: IconProps) {
    return <X size={size} aria-hidden="true" />
}

export function DashboardIcon({ size = 20 }: IconProps) {
    return <LayoutDashboard size={size} aria-hidden="true" />
}

export function CalendarIcon({ size = 20 }: IconProps) {
    return <CalendarDays size={size} aria-hidden="true" />
}

export function ChevronDownIcon({ size = 18 }: IconProps) {
    return <ChevronDown size={size} aria-hidden="true" />
}

export function ChevronLeftIcon({ size = 16 }: IconProps) {
    return <ChevronLeft size={size} aria-hidden="true" />
}

export function ChevronRightIcon({ size = 16 }: IconProps) {
    return <ChevronRight size={size} aria-hidden="true" />
}
