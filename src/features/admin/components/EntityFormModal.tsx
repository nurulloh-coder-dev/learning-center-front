import type { FormEvent } from 'react'
import { useSession } from '@/app/providers/useAuth'
import { errorMessage } from '@/shared/api'
import { useT } from '@/shared/i18n'
import { cn, formatHeader, normalizePhone } from '@/shared/lib'
import { Button, ErrorBox, Field, Input, Modal, type SelectOption } from '@/shared/ui'
import { useEntityDraft } from '../hooks/useEntityDraft'
import { useFormFieldOptions } from '../hooks/useFormFieldOptions'
import { usePhoneLookup } from '../hooks/usePhoneLookup'
import { CheckboxGroup } from './CheckboxGroup'
import { FormFieldControl } from './FormFieldControl'
import { GroupRoomConflicts, TeacherPickerHint } from './GroupFormHints'
import { NoFieldsModal } from './NoFieldsModal'
import { PhoneLookupHints } from './PhoneLookupHints'
import type { EntityFormConfig, FormField, FormValues, ModalMode } from '../types'

interface EntityFormModalProps {
    mode: ModalMode
    /** Sarlavhada ko'rinadigan bo'lim nomi (birlikda, tarjima qilingan). */
    entityLabel: string
    initialValues: FormValues
    /** Qoralama kaliti — bo'lim va qator bo'yicha (`entity:students:new`). */
    draftKey: string
    formConfig?: EntityFormConfig
    /** Konfiguratsiyasiz rejimda maydonlar shu kalitlardan yasaladi. */
    fallbackColumns: string[]
    teacherOptions: SelectOption[]
    groupOptions: SelectOption[]
    branchOptions: SelectOption[]
    isSaving: boolean
    error: unknown
    onSubmit: (values: FormValues) => void
    onClose: () => void
}

/**
 * Yaratish/tahrirlash formasi.
 *
 * Forma qiymatlari SHU komponent ichida yashaydi: ilgari ular sahifaning
 * state'ida edi va har harf yozilganda butun dashboard qayta render bo'lardi.
 */
export function EntityFormModal({
    mode,
    entityLabel,
    initialValues,
    draftKey,
    formConfig,
    fallbackColumns,
    teacherOptions,
    groupOptions,
    branchOptions,
    isSaving,
    error,
    onSubmit,
    onClose,
}: EntityFormModalProps) {
    const { t } = useT()
    const session = useSession()
    const draft = useEntityDraft(draftKey, mode, formConfig, initialValues)
    const { value: values, setValue: setValues } = draft

    /*
     * Telefon bo'yicha qidiruv — faqat yangi odam qo'shayotganda.
     * Tahrirlashda odam allaqachon ma'lum, qidirishning ma'nosi yo'q.
     */
    const isLookup = mode === 'create' && formConfig?.lookupByPhone === true
    const phone = String(values.phone ?? '')

    const { found, isSearching, decision, confirmExisting, rejectExisting, resetDecision } = usePhoneLookup(
        session.token,
        phone,
        isLookup,
        setValues
    )

    const eyebrow = mode === 'create' ? t('admin.newRecord') : t('admin.editRecord')
    const title =
        mode === 'create'
            ? t('admin.newTitle', { entity: entityLabel })
            : t('admin.editTitle', { entity: entityLabel })

    const fields: FormField[] = formConfig
        ? typeof formConfig.fields === 'function'
            ? formConfig.fields(mode)
            : formConfig.fields
        : []

    const { options: serverOptions, soleBranchId, teacherState } = useFormFieldOptions({
        token: session.token,
        mode,
        fields,
        values,
        initialValues,
        teacherOptions,
        groupOptions,
        branchOptions,
    })
    const wide = formConfig?.wide === true

    function setValue(key: string, value: unknown) {
        if (key === 'phone') resetDecision()
        setValues((current) => ({ ...current, [key]: value }))
    }

    // "Bekor qilish" — ongli tanlov: qoralama so'ramasdan o'chadi.
    const cancel = () => {
        draft.discard()
        onClose()
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        draft.discard()
        // Bo'shliqlar faqat ko'rinish uchun edi: serverga tozalangan
        // ko'rinishda ketmasa, "+998 90 …" va "+99890…" ikki xil raqam
        // bo'lib qoladi va yagonalik sharti ishlamaydi.
        onSubmit({
            ...values,
            ...(soleBranchId ? { branchId: soleBranchId } : {}),
            ...(values.phone ? { phone: normalizePhone(String(values.phone)) } : {}),
            ...(values.parentPhone
                ? { parentPhone: normalizePhone(String(values.parentPhone)) }
                : {}),
        })
    }

    if (!formConfig && fallbackColumns.length === 0) {
        return <NoFieldsModal eyebrow={eyebrow} title={title} onClose={onClose} />
    }

    return (
        <Modal
            eyebrow={eyebrow}
            title={title}
            onClose={onClose}
            draft={draft}
            maxWidth={wide ? 'max-w-[min(90rem,96vw)]' : undefined}
        >
            <form
                onSubmit={handleSubmit}
                className={cn('flex flex-col', wide ? 'gap-5 sm:min-h-[70vh]' : 'gap-3.5')}
            >
                <div className={wide ? 'grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col gap-3.5'}>
                    {formConfig
                        ? fields
                              // Filial umuman bo'lmasa tanlagich yashiriladi (tanlashga
                              // narsa yo'q); bitta bo'lsa — qulflangan holda ko'rinadi.
                              .filter((field) => field.optionsSource !== 'branches' || branchOptions.length > 0)
                              .map((field) => (
                              <div key={field.key} className="flex flex-col gap-1.5">
                                  {field.type === 'multiselect' ? (
                                      <CheckboxGroup
                                          legend={t(field.labelKey)}
                                          options={field.optionsSource ? serverOptions[field.optionsSource] : []}
                                          value={Array.isArray(values[field.key]) ? (values[field.key] as string[]) : []}
                                          onChange={(next) => setValue(field.key, next)}
                                          emptyText={t('field.noCourses')}
                                      />
                                  ) : (
                                      <Field label={t(field.labelKey)}>
                                          {renderControl(field)}
                                      </Field>
                                  )}
                                  {field.optionsSource === 'freeTeachers' && <TeacherPickerHint state={teacherState} />}
                                  {field.key === 'room' && (
                                      <GroupRoomConflicts
                                          mode={mode}
                                          values={values}
                                          initialValues={initialValues}
                                          soleBranchId={soleBranchId}
                                      />
                                  )}
                                  {field.key === 'phone' && (
                                      <PhoneLookupHints
                                          isLookup={isLookup}
                                          found={found}
                                          isSearching={isSearching}
                                          decision={decision}
                                          onConfirm={confirmExisting}
                                          onReject={rejectExisting}
                                      />
                                  )}
                              </div>
                          ))
                        : fallbackColumns.map((key) => (
                              <Field key={key} label={formatHeader(key)}>
                                  {renderTextInput(key)}
                              </Field>
                          ))}
                </div>

                {mode === 'create' && formConfig?.createHintKey && (
                    <p className="text-[0.72rem] leading-snug text-fg-faint">
                        {t(formConfig.createHintKey)}
                    </p>
                )}

                {error != null && <ErrorBox>{errorMessage(error)}</ErrorBox>}

                <div className={cn('flex justify-end gap-2.5', wide ? 'mt-auto pt-2' : 'mt-1')}>
                    <Button onClick={cancel}>{t('common.cancel')}</Button>
                    <Button type="submit" variant="primary" disabled={isSaving}>
                        {isSaving ? t('common.saving') : t('common.save')}
                    </Button>
                </div>
            </form>
        </Modal>
    )

    function renderControl(field: FormField) {
        const options: SelectOption[] = field.optionsSource
            ? // Serverdan kelgan nomlar tarjima qilinmaydi — ular foydalanuvchi kiritgan ma'lumot.
              serverOptions[field.optionsSource]
            : (field.options ?? []).map((option) => ({ value: option.value, label: t(option.labelKey) }))
        const lockedValue = field.optionsSource === 'branches' ? soleBranchId : undefined
        // Telefon topilib, javob berilmaguncha qolganlari o'chiq turadi: aks holda
        // administrator yozib bo'lgach ustiga boshqa ism tushadi va nima o'zgarganini sezmaydi.
        const lookupLocked = isLookup && found !== null && decision === null && field.key !== 'phone'
        // O'qituvchi oxirida tanlanadi: daraja va vaqt bo'lmasa kurs noma'lum.
        const teacherLocked =
            field.optionsSource === 'freeTeachers' && (teacherState === 'needsInput' || teacherState === 'loading')
        return (
            <FormFieldControl
                field={field}
                value={values[field.key]}
                options={options}
                lockedValue={lockedValue}
                disabled={lookupLocked || teacherLocked}
                onChange={(next) => setValue(field.key, next)}
            />
        )
    }

    function renderTextInput(key: string) {
        const raw = values[key]
        return (
            <Input
                value={
                    typeof raw === 'object' && raw !== null
                        ? JSON.stringify(raw)
                        : ((raw as string | number | undefined) ?? '')
                }
                onChange={(event) => setValue(key, event.target.value)}
            />
        )
    }
}
