import type { UserCreatedResponseDto, UserDto } from './user'

export interface TeacherDto {
    id: string
    userDto?: UserDto
    /** O'qituvchi dars beradigan kurslar — guruhga faqat shu kurs darajasi bilan qo'yiladi. */
    courses?: { id: string; name: string }[]
}

/** `POST /teacher` tanasi — `TeacherCreateDto`. */
export interface TeacherCreatePayload {
    user: {
        fullName: string
        phone: string
        birthDate: string | null
        role: 'TEACHER'
        branchId: string
    }
    /** Importda kurs so'ralmaydi — bo'sh qoladi, keyin profildan qo'shiladi. */
    courseIds?: string[]
}

/** `POST /teacher` va `POST /teacher/list` dagi har bir yaratilgan o'qituvchi. */
export interface TeacherCreateResponseDto {
    id: string
    userDto: UserCreatedResponseDto
    totalTeachingExp: number
    currPlaceTeachingExp: number
}
