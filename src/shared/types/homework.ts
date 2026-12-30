/**
 * Uy vazifasi DTO'lari. Manba — backend `entity/dto/content`, `homework`,
 * `attempt` va `studentHomework` paketlari.
 *
 * `id: null` — yangi element. Mavjud element tahrirlanganda id albatta qaytariladi:
 * aks holda backend yangi qator ochadi va o'quvchilarning natijasi yo'qoladi.
 */

export type ContentType = 'VOCAB_PACK' | 'MULTIPLE_CHOICE' | 'GAP_FILLING'

export interface VocabItemDto {
    id: string | null
    word: string
    translationUz: string | null
    translationRu: string | null
    translationEn: string | null
    acceptedAlternative: string | null
    transcript: string | null
    imageUrl: string | null
}

export interface McQuestionDto {
    id: string | null
    question: string
    options: string[]
    /** To'g'ri variantning `options` dagi 0 dan boshlangan o'rni. */
    answerIndex: number
}

export interface McPageDto {
    id: string | null
    passage: string | null
    imageUrl: string | null
    audioKey: string | null
    questions: McQuestionDto[]
}

export interface GapFillingPageDto {
    id: string | null
    imageUrl: string | null
    /** `[!so'z!]` — yoziladigan bo'shliq, `[?a*|b|c?]` — tanlanadigan. */
    text: string
    showWordBank: boolean
    extraWords: string[]
}

export type ContentDto =
    | { type: 'VOCAB_PACK'; id: string | null; withImage: boolean; items: VocabItemDto[] }
    | { type: 'MULTIPLE_CHOICE'; id: string | null; pages: McPageDto[] }
    | { type: 'GAP_FILLING'; id: string | null; pages: GapFillingPageDto[] }

export interface HomeworkDto {
    id: string
    title: string
    courseId: string
    levelId: string
    contents: ContentDto[]
}

export interface CreateHomeworkDto {
    title: string
    courseId: string
    levelId: string
    contents: ContentDto[]
}

export interface HomeworkUpdateDto {
    title: string
    courseId: string
    levelId: string
}

/* ---------- O'quvchi tomoni: javoblar yashirilgan ko'rinish ---------- */

/** `GET /student/assignment?groupId=` — tanlangan guruhning oxirgi vazifasi. */
export interface HomeworkAssignmentSummaryDto {
    assignmentId: string
    homeworkTitle: string
    assignedDate: string
    percentDone: number
}

export interface StudentVocabWord {
    id: string
    word: string
    translationUz: string | null
    translationRu: string | null
    translationEn: string | null
    acceptedAlternative: string | null
    transcript: string | null
    imageUrl: string | null
}

export interface StudentChoicePage {
    id: string
    passage: string | null
    imageUrl: string | null
    audioUrl: string | null
    questions: { id: string; question: string; options: string[] }[]
}

export interface StudentGap {
    index: number
    type: 'TEXT' | 'CHOICE'
    options: string[] | null
}

export interface StudentGapPage {
    id: string
    imageUrl: string | null
    /** Bo'shliqlar o'rnida `{0}`, `{1}` …; qatorlar `\n` bilan. */
    text: string
    gaps: StudentGap[]
    wordBank: string[] | null
}

export type StudentContent =
    | { type: 'VOCAB_PACK'; id: string; withImage: boolean; items: StudentVocabWord[] }
    | { type: 'MULTIPLE_CHOICE'; id: string; pages: StudentChoicePage[] }
    | { type: 'GAP_FILLING'; id: string; pages: StudentGapPage[] }

export interface ContentProgress {
    correctPercentage: number
    attemptCount: number
    results: Record<string, boolean>
}

export interface StudentAssignmentViewDto {
    assignmentId: string
    homeworkTitle: string
    courseLanguage: string | null
    contents: StudentContent[]
    /** contentId → eng yaxshi natija; topshirilmagan bo'lim bu yerda yo'q. */
    progress: Record<string, ContentProgress>
}

export interface AttemptRequest {
    assignmentId: string
    contentId: string
    answers: Record<string, string>
}

export interface AttemptDto {
    assignmentId: string
    contentId: string
    correctPercentage: number
    attemptCount: number
    results: Record<string, boolean>
}

/* ---------- Vazifa uchun fayl yuklash ---------- */

/** `POST /image/homework` javobi (backend `ImageDto`). */
export interface HomeworkImageDto {
    id: string | null
    imageUrl: string
    originalFileName: string | null
}

/** `POST /audio/homework` javobi; `key` — `McPageDto.audioKey` ga yoziladi. */
export interface AudioUploadDto {
    key: string
    url: string
    originalFileName: string | null
}
