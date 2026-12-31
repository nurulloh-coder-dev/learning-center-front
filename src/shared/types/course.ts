import type { GroupLevelNameDto } from './group'

/**
 * Kurs o'rgatadigan til (backend `CourseLanguage`). Nomdan aniqlanmaydi — nom erkin matn
 * ("Ingliz tili", "ingilis"…), shuning uchun administrator ro'yxatdan tanlaydi.
 */
export type CourseLanguage = 'ENGLISH' | 'RUSSIAN' | 'GERMAN' | 'FRENCH' | 'SPANISH' | 'ITALIAN' | 'TURKISH' | 'ARABIC' | 'KOREAN' | 'JAPANESE' | 'CHINESE' | 'UZBEK'

/**
 * Kurs (Ingliz tili, Matematika, …). Backend: `CourseDto(id, name, language, levels)`.
 * `language: null` — til kursi emas (Matematika, Fizika): unda lug'at bo'limi bo'lmaydi.
 * `levels` — kursning darajalari, tartib raqami bo'yicha saralangan holda
 * keladi: kartalar sahifasi har kurs uchun alohida so'rov yubormasin.
 */
export interface CourseDto {
    id: string
    name: string
    language: CourseLanguage | null
    levels: GroupLevelNameDto[]
}

/** `POST /course` va `PUT /course/{id}` tanasi. */
export interface CourseWriteDto {
    name: string
    /** Forma doim to'liq yuboradi: `null` — "til kursi emas". */
    language: CourseLanguage | null
}
