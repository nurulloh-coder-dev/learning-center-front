import type { GroupOverviewDto } from '@/shared/types'

export interface GroupTrendPoint {
    /** "YYYY-MM" — o'qish va saralash uchun barqaror shakl. */
    month: string
    groups: number
    students: number
}

function monthKey(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

/**
 * Oxirgi `months` oyda boshlangan guruhlar va ulardagi faol o'quvchilar.
 * Bo'sh oylar ham 0 bilan qaytadi — aks holda grafik o'qi "sakraydi".
 * `now` parametr — test vaqtga bog'liq bo'lmasligi uchun.
 */
export function buildGroupTrend(groups: GroupOverviewDto[], months: number, now: Date = new Date()): GroupTrendPoint[] {
    const points = new Map<string, GroupTrendPoint>()
    for (let offset = months - 1; offset >= 0; offset--) {
        const key = monthKey(new Date(now.getFullYear(), now.getMonth() - offset, 1))
        points.set(key, { month: key, groups: 0, students: 0 })
    }
    for (const group of groups) {
        if (!group.startDate) continue
        const point = points.get(group.startDate.slice(0, 7))
        if (!point) continue
        point.groups += 1
        point.students += group.activeStudentsCount ?? 0
    }
    return [...points.values()]
}

export interface GroupSummary {
    active: number
    students: number
}

/** "Faol" — boshlanmoqda yoki davom etmoqda (tugaganlar hisobga olinmaydi). */
export function summarizeGroups(groups: GroupOverviewDto[]): GroupSummary {
    const active = groups.filter((group) => group.status === 'STARTING' || group.status === 'ONGOING')
    return {
        active: active.length,
        students: active.reduce((sum, group) => sum + (group.activeStudentsCount ?? 0), 0),
    }
}
