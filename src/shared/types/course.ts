import type { GroupLevelNameDto } from './group'

/**
 * Kurs (Ingliz tili, Matematika, …). Backend: `CourseDto(id, name, levels)`.
 * `levels` — kursning darajalari, tartib raqami bo'yicha saralangan holda
 * keladi: kartalar sahifasi har kurs uchun alohida so'rov yubormasin.
 */
export interface CourseDto {
    id: string
    name: string
    levels: GroupLevelNameDto[]
}

/** `POST /course` va `PUT /course/{id}` tanasi. */
export interface CourseWriteDto {
    name: string
}
