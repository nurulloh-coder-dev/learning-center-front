import { useNavigate, useSearchParams } from 'react-router-dom'
import type { CourseDto } from '@/shared/types'
import { storagePath } from '../lib/storagePath'
import { toDto } from '../lib/contentDraft'
import { useCourseOptions, useHomework, useHomeworkMutations } from './useHomework'
import { useHomeworkEditor } from './useHomeworkEditor'

/**
 * Tahrirlagich sahifasining hamma mantig'i. `id` yo'q — yangi vazifa: hammasi bitta
 * `POST` bilan yaratiladi (backend bo'limsiz vazifani qabul qilmaydi). Mavjud vazifada
 * sarlavha va har bo'lim alohida saqlanadi — backend API'si shunday.
 */
export function useHomeworkEditorPage(token: string, id: string | undefined) {
    const navigate = useNavigate()
    const [params] = useSearchParams()
    const homework = useHomework(token, id)
    const courses = useCourseOptions(token)
    const mutations = useHomeworkMutations(token)
    // Ombordan "Yangi vazifa" bosilgan bo'lsa, tanlangan kurs va daraja oldindan to'ladi.
    const editor = useHomeworkEditor(homework.data ?? null, { courseId: params.get('course') ?? '', levelId: params.get('level') ?? '' })
    const isNew = !id

    const metaComplete = !!(editor.meta.title.trim() && editor.meta.courseId && editor.meta.levelId)
    const errorCount = editor.cards.reduce((n, c) => n + c.errors.length, 0)
    const canCreate = metaComplete && editor.cards.length > 0 && errorCount === 0

    function create() {
        mutations.create.mutate(
            { ...editor.meta, title: editor.meta.title.trim(), contents: editor.allDrafts().map(toDto) },
            { onSuccess: (saved) => saved && navigate(`/homework/${saved.id}`, { replace: true }) },
        )
    }

    function saveMeta() {
        if (!id) return
        mutations.updateMeta.mutate(
            { id, body: { ...editor.meta, title: editor.meta.title.trim() } },
            { onSuccess: () => editor.markMetaSaved() },
        )
    }

    function saveContent(key: string) {
        const card = editor.cards.find((c) => c.draft.key === key)
        if (!id || !card) return
        mutations.saveContent.mutate(
            { id, content: toDto(card.draft), key },
            { onSuccess: (saved) => saved && editor.applySaved(key, saved) },
        )
    }

    function deleteContent(key: string) {
        const card = editor.cards.find((c) => c.draft.key === key)
        if (!card) return
        // Hali saqlanmagan bo'lim faqat ekrandan olinadi.
        if (!id || !card.draft.id) return editor.dropCard(key)
        mutations.removeContent.mutate({ id, contentId: card.draft.id }, { onSuccess: () => editor.dropCard(key) })
    }

    function deleteHomework() {
        if (!id) return
        mutations.remove.mutate(id, { onSuccess: () => navigate(storagePath(editor.meta.courseId, editor.meta.levelId), { replace: true }) })
    }

    const error =
        mutations.create.error ?? mutations.updateMeta.error ?? mutations.saveContent.error ??
        mutations.removeContent.error ?? mutations.remove.error ?? null

    return {
        isNew,
        /** Qaytish — shu vazifaning kurs va darajasiga. */
        backPath: storagePath(editor.meta.courseId, editor.meta.levelId),
        homework,
        courses: courses.data ?? [],
        // Lug'at faqat til kursida (backend ham rad etadi). Kurs hali tanlanmagan bo'lsa — cheklovsiz.
        vocabAllowed: vocabAllowed(courses.data ?? [], editor.meta.courseId),
        editor,
        metaComplete,
        canCreate,
        errorCount,
        create,
        saveMeta,
        saveContent,
        deleteContent,
        deleteHomework,
        savingKey: mutations.saveContent.isPending ? mutations.saveContent.variables?.key : undefined,
        isCreating: mutations.create.isPending,
        isSavingMeta: mutations.updateMeta.isPending,
        isDeleting: mutations.remove.isPending,
        error,
    }
}

function vocabAllowed(courses: CourseDto[], courseId: string): boolean {
    const course = courses.find((c) => c.id === courseId)
    return !course || course.language != null
}
