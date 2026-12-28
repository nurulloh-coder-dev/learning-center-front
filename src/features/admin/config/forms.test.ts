import { describe, expect, it } from 'vitest'
import { FORM_CONFIGS, toMaxStudents } from './forms'
import type { AdminRow } from '../types'

describe('students form config', () => {
    const config = FORM_CONFIGS.students!

    it('ichma-ich userDto dan boshlang’ich qiymatlarni oladi', () => {
        const row: AdminRow = {
            id: '1',
            userDto: { fullName: 'Aziza Karimova', phone: '+998901234567', birthDate: '2005-02-01' },
            parentPhone: '+998907654321',
        }
        expect(config.getInitialValues(row)).toEqual({
            fullName: 'Aziza Karimova',
            phone: '+998901234567',
            birthDate: '2005-02-01',
            parentPhone: '+998907654321',
        })
    })

    // StudentDto ning aniq shakli tasdiqlanmagan — yassi maydonlar zaxira yo'l.
    it('userDto bo’lmasa yassi maydonlarga tushadi', () => {
        const row: AdminRow = { id: '1', fullName: 'Bek Toshev', phone: '+998901112233' }
        expect(config.getInitialValues(row)).toMatchObject({
            fullName: 'Bek Toshev',
            phone: '+998901112233',
        })
    })

    it('yangi qator uchun bo’sh forma beradi', () => {
        expect(config.getInitialValues(null)).toEqual({
            fullName: '',
            phone: '',
            birthDate: '',
            parentPhone: '',
        })
    })

    it('create payload rolni STUDENT qilib qo’yadi va branchId ni qo’shadi', () => {
        expect(
            config.buildCreatePayload({ fullName: 'A', phone: 'p', birthDate: 'd', parentPhone: 'pp', branchId: 'b1' })
        ).toEqual({
            userCreateDto: { fullName: 'A', phone: 'p', birthDate: 'd', role: 'STUDENT', branchId: 'b1' },
            parentPhone: 'pp',
        })
    })

    it('update payload rol yubormaydi va `user` kalitini ishlatadi', () => {
        const payload = config.buildUpdatePayload({ fullName: 'A', phone: 'p', birthDate: 'd', parentPhone: 'pp' })
        expect(payload).toEqual({
            user: { fullName: 'A', phone: 'p', birthDate: 'd' },
            parentPhone: 'pp',
        })
    })

    it('yaratishda filial serverdan kelgan ro’yxatdan tanlanadi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('create') : config.fields
        const branchField = fields.find((field) => field.key === 'branchId')
        expect(branchField?.type).toBe('select')
        expect(branchField?.optionsSource).toBe('branches')
    })

    it('tahrirlashda filial maydoni ko’rsatilmaydi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('edit') : config.fields
        expect(fields.map((field) => field.key)).not.toContain('branchId')
    })
})

describe('teachers form config', () => {
    const config = FORM_CONFIGS.teachers!

    it('create payload rolni TEACHER qilib qo’yadi va branchId ni qo’shadi', () => {
        expect(
            config.buildCreatePayload({ fullName: 'A', phone: 'p', birthDate: 'd', branchId: 'b2', courseIds: ['en', 'math'] })
        ).toEqual({
            user: { fullName: 'A', phone: 'p', birthDate: 'd', role: 'TEACHER', branchId: 'b2' },
            courseIds: ['en', 'math'],
        })
    })

    it('update payload rol va branchId yubormaydi', () => {
        expect(config.buildUpdatePayload({ fullName: 'A', phone: 'p', birthDate: 'd', branchId: 'b2' })).toEqual({
            user: { fullName: 'A', phone: 'p', birthDate: 'd' },
            // Kurslar belgilanmagan bo'lsa ham ro'yxat ketadi — backend uni to'liq almashtiradi.
            courseIds: [],
        })
    })

    it('tahrirlashda o‘qituvchining mavjud kurslari belgilangan holda ochiladi', () => {
        const row: AdminRow = { id: 't1', userDto: { fullName: 'A' }, courses: [{ id: 'en', name: 'Ingliz tili' }] }
        expect(config.getInitialValues(row).courseIds).toEqual(['en'])
    })

    it('yaratishda filial serverdan kelgan ro’yxatdan tanlanadi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('create') : config.fields
        const branchField = fields.find((field) => field.key === 'branchId')
        expect(branchField?.type).toBe('select')
        expect(branchField?.optionsSource).toBe('branches')
    })

    it('tahrirlashda filial maydoni ko’rsatilmaydi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('edit') : config.fields
        expect(fields.map((field) => field.key)).not.toContain('branchId')
    })
})

describe('groups form config', () => {
    const config = FORM_CONFIGS.groups!

    it('kunlar tanlagichi emas, ODD/EVEN tanlagichi ishlatiladi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('create') : config.fields
        const dayField = fields.find((field) => field.key === 'dayType')
        expect(dayField?.type).toBe('select')
        expect(dayField?.options?.map((option) => option.value)).toEqual(['ODD', 'EVEN'])
    })

    it('yaratishda status maydoni ko’rsatilmaydi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('create') : config.fields
        expect(fields.map((field) => field.key)).not.toContain('status')
    })

    it('yaratishda filial tanlanadi va payload’ga branchId ketadi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('create') : config.fields
        expect(fields.find((field) => field.key === 'branchId')?.optionsSource).toBe('branches')
        expect(config.buildCreatePayload({ branchId: 'b1' })).toMatchObject({ branchId: 'b1' })
    })

    it('yaratishda boshlanish darajasi tanlanadi va payload’ga levelId ketadi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('create') : config.fields
        expect(fields.find((field) => field.key === 'levelId')?.optionsSource).toBe('levels')
        expect(config.buildCreatePayload({ levelId: 'lv2' })).toMatchObject({ levelId: 'lv2' })
    })

    it('daraja tanlanmasa levelId null ketadi', () => {
        expect(config.buildCreatePayload({ levelId: '' })).toMatchObject({ levelId: null })
    })

    it('tahrirlashda daraja maydoni yo’q', () => {
        const fields = typeof config.fields === 'function' ? config.fields('edit') : config.fields
        expect(fields.map((field) => field.key)).not.toContain('levelId')
    })

    it('tahrirlashda filial maydoni yo’q', () => {
        const fields = typeof config.fields === 'function' ? config.fields('edit') : config.fields
        expect(fields.map((field) => field.key)).not.toContain('branchId')
    })

    it('tahrirlashda status maydoni qo’shiladi', () => {
        const fields = typeof config.fields === 'function' ? config.fields('edit') : config.fields
        expect(fields.map((field) => field.key)).toContain('status')
    })

    it('jadval vaqtidan soniyalarni olib tashlaydi va dayType ni oladi', () => {
        const row: AdminRow = {
            id: 'g1',
            name: 'Beginners A',
            timeTable: { dayType: 'EVEN', startTime: '09:00:00', endTime: '10:30:00' },
        }
        expect(config.getInitialValues(row)).toMatchObject({
            startTime: '09:00',
            endTime: '10:30',
            dayType: 'EVEN',
        })
    })

    // Jadvali yo'q guruhda forma bo'sh emas, ODD dan boshlansin.
    it('jadval yo’q bo’lsa dayType ODD bo’ladi', () => {
        expect(config.getInitialValues(null)).toMatchObject({ dayType: 'ODD' })
    })

    // G'ildirakda bo'sh holat yo'q: ekranda ko'ringan vaqt saqlanadigani bilan bir xil bo'lsin.
    it('yangi guruhga standart vaqt 09:00–10:30 beriladi', () => {
        expect(config.getInitialValues(null)).toMatchObject({ startTime: '09:00', endTime: '10:30' })
    })

    it('daraja, sana va vaqt o‘qituvchidan oldin; o‘qituvchi eng oxirida', () => {
        const fields = typeof config.fields === 'function' ? config.fields('create') : config.fields
        const keys = fields.map((f) => f.key)
        expect(keys).toEqual(['name', 'branchId', 'levelId', 'startDate', 'dayType', 'startTime', 'endTime', 'room', 'maxStudents', 'teacherId'])
        expect(fields.find((f) => f.key === 'levelId')?.searchable).toBe(true)

        const startDateField = fields.find((f) => f.key === 'startDate')
        expect(startDateField).toEqual({
            key: 'startDate',
            labelKey: 'group.startDate',
            type: 'date',
            required: true,
        })
    })

    it('teacherId maydoni bo‘sh o‘qituvchilar ro‘yxatidan', () => {
        const fields = typeof config.fields === 'function' ? config.fields('create') : config.fields
        const teacherIdField = fields.find((f) => f.key === 'teacherId')
        expect(teacherIdField?.optionsSource).toBe('freeTeachers')
    })

    it('row dagi startDate mavjud bo’lsa uni oladi, yo’q bo’lsa bugungi sana qilib beradi', () => {
        const row: AdminRow = {
            id: 'g1',
            name: 'Beginners A',
            startDate: '2025-01-15T00:00:00Z',
        }
        expect(config.getInitialValues(row)).toMatchObject({
            startDate: '2025-01-15',
        })

        const today = new Date().toISOString().slice(0, 10)
        expect(config.getInitialValues(null)).toMatchObject({
            startDate: today,
        })
    })

    it('create payload startDate ni o’z ichiga oladi', () => {
        expect(
            config.buildCreatePayload({
                name: 'Beginners A',
                room: '12',
                startDate: '2025-02-01',
                teacherId: 't1',
                dayType: 'ODD',
                startTime: '09:00',
                endTime: '10:30',
            })
        ).toEqual({
            name: 'Beginners A',
            room: '12',
            startDate: '2025-02-01',
            teacherId: 't1',
            timeTable: { dayType: 'ODD', startTime: '09:00', endTime: '10:30' },
            maxStudents: null,
            levelId: null,
        })
    })

    it('update payload startDate ni o’z ichiga oladi', () => {
        expect(
            config.buildUpdatePayload({
                name: 'Beginners A',
                room: '12',
                startDate: '2025-02-01',
                teacherId: 't1',
                dayType: 'ODD',
                startTime: '09:00',
                endTime: '10:30',
                status: 'ONGOING',
            })
        ).toEqual({
            name: 'Beginners A',
            room: '12',
            startDate: '2025-02-01',
            teacherId: 't1',
            timeTable: { dayType: 'ODD', startTime: '09:00', endTime: '10:30' },
            status: 'ONGOING',
            maxStudents: null,
        })
    })

    // Backend `mapUpdate` maxStudents ni har doim yozadi: yuborilmasa limit o'chib ketardi.
    it('tahrirlashda maxStudents mavjud qiymat bilan qayta yuboriladi', () => {
        const values = config.getInitialValues({ id: 'g1', name: 'A', maxStudents: 20 })
        expect(values.maxStudents).toBe(20)
        expect(config.buildUpdatePayload(values)).toMatchObject({ maxStudents: 20 })
    })

    it('maxStudents maydoni yaratishda ham, tahrirlashda ham bor', () => {
        for (const mode of ['create', 'edit'] as const) {
            const fields = typeof config.fields === 'function' ? config.fields(mode) : config.fields
            expect(fields.find((field) => field.key === 'maxStudents')?.type).toBe('number')
        }
    })
})

describe('toMaxStudents', () => {
    it('musbat butun sonni raqamga aylantiradi', () => {
        expect(toMaxStudents('25')).toBe(25)
        expect(toMaxStudents(25)).toBe(25)
    })

    it('bo’sh, nol, manfiy yoki kasr qiymat — limit yo’q (null)', () => {
        for (const value of ['', null, undefined, '0', '-3', '2.5', 'abc']) {
            expect(toMaxStudents(value)).toBeNull()
        }
    })
})

describe('lessons form config', () => {
    const config = FORM_CONFIGS.lessons!

    function fieldsFor(mode: 'create' | 'edit') {
        return typeof config.fields === 'function' ? config.fields(mode) : config.fields
    }

    it('yaratishda guruh serverdan kelgan ro’yxatdan tanlanadi', () => {
        const groupField = fieldsFor('create').find((field) => field.key === 'groupId')
        expect(groupField?.type).toBe('select')
        expect(groupField?.optionsSource).toBe('groups')
    })

    // LessonUpdateDto faqat `topic` ni oladi — guruhni almashtirib bo'lmaydi.
    it('tahrirlashda guruh maydoni ko’rsatilmaydi', () => {
        expect(fieldsFor('edit').map((field) => field.key)).toEqual(['topic'])
    })

    it('create payload LessonCreateDto shaklida', () => {
        expect(config.buildCreatePayload({ groupId: 'g1', topic: 'Unit 3' })).toEqual({
            groupId: 'g1',
            topic: 'Unit 3',
        })
    })

    it('update payload faqat nomni yuboradi', () => {
        expect(config.buildUpdatePayload({ groupId: 'g1', topic: 'Unit 3' })).toEqual({
            topic: 'Unit 3',
        })
    })

    it('tahrirlashda guruh id si qatordan olinadi', () => {
        const row: AdminRow = { id: 'l1', group: { id: 'g7', name: 'Beginners A' } }
        expect(config.getInitialValues(row)).toEqual({ groupId: 'g7', topic: '' })
    })

    it('yangi dars uchun bo’sh forma beradi', () => {
        expect(config.getInitialValues(null)).toEqual({ groupId: '', topic: '' })
    })
})
