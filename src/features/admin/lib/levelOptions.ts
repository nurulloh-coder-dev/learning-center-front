import type { SelectOption } from '@/shared/ui'
import type { GroupLevelOptionDto } from '@/shared/types'

/**
 * "Ingliz tili · A1": turli kurslarda bir xil nomli daraja bo'ladi, kurs
 * nomisiz administrator qaysi "A1" ekanini ajrata olmaydi. Qidiruv ham shu
 * matn bo'yicha — "mat" yozsa matematikaning hamma darajasi chiqadi.
 */
export function toLevelOptions(levels: GroupLevelOptionDto[]): SelectOption[] {
    return levels.map((level) => ({
        value: level.id,
        label: level.courseName ? `${level.courseName} · ${level.name}` : level.name,
    }))
}
