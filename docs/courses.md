# Kurslar va darajalar

**Model:** markazda kurslar bor (Ingliz tili, Matematika, IELTS …), har bir
daraja bitta kursga tegishli. Kurssiz daraja yaratib bo'lmaydi — backendda
`Level.course` majburiy, `POST /group-level` `courseId` siz 400 qaytaradi.

## Ekranlar

| Yo'l | Nima | Fayl |
| --- | --- | --- |
| `/courses` | Kurslar kartalari: nomi, tili (til kursida), darajalar soni, birinchi 6 ta daraja tartib bilan; butun karta bosiladi | `features/courses/pages/CoursesPage.tsx` |
| `/courses/:courseId` | Bitta kurs: nomi va tilini o'zgartirish, o'chirish, darajalarni qo'shish/tahrirlash/surish/o'chirish | `features/courses/pages/CourseDetailPage.tsx` |
| `/group-levels` | Eski yo'l — `/courses` ga yo'naltiradi | `app/routes/AppRoutes.tsx` |

Kim ko'radi: `ADMINISTRATOR` va `SUPER_ADMIN` (chap menyuda "Kurslar").
Yozish (kurs/daraja qo'shish, o'zgartirish, o'chirish) backendda
`GROUP_MANAGEMENT` ruxsatini talab qiladi; super-admin'da u doim bor.

## Bo'lim tuzilishi (`src/features/courses/`)

```
api/         coursesApi.ts (kurs CRUD), groupLevelsApi.ts (kurs ichidagi darajalar)
hooks/       useCourses.ts, useGroupLevels.ts, useLevelEditor.ts (kurs sahifasining holati)
components/  CourseCard, CourseHeader, CourseFormModal, GroupLevelTable, GroupLevelFormModal
lib/         groupLevelOrder.ts (tartib), groupLevelPayload.ts (forma → DTO), courseLanguages.ts (til ro'yxati)
pages/       CoursesPage, CourseDetailPage
```

Yangi narsa qo'shish: kursga yangi maydon (masalan tavsif) — `CourseDto`
(`shared/types/course.ts`), `CourseFormModal` va backenddagi
`CourseCreateDto`/`CourseUpdateDto`. Kurs sahifasiga yangi blok —
`CourseDetailPage` ga, mantig'i alohida hook'da.

## Endpointlar

| So'rov | Javob / izoh |
| --- | --- |
| `GET /course?page=&size=&search=` | `Page<CourseDto>`; `CourseDto = { id, name, language, levels: [{ id, name }] }`, darajalar tartib bilan |
| `GET /course/{id}` | `CourseDto` |
| `POST /course` `{ name, language }` | 201; nom tashkilot ichida takrorlanmaydi (katta-kichik harf farqsiz) → 409 |
| `PUT /course/{id}` `{ name, language }` | yangi nom ham takrorlanmasligi kerak → 409 |
| `DELETE /course/{id}` | 204; darajasi bor kurs o'chirilmaydi → 409, sababi server xabarida |
| `GET /group-level?courseId=` | shu kursning darajalari (`courseId` siz — tashkilotdagi hammasi) |
| `POST /group-level` | `courseId` majburiy; tartib raqami va nom **kurs ichida** takrorlanmaydi |

## Qoidalar

- **Kurs tili** (`language`: `ENGLISH`, `RUSSIAN`, `GERMAN` …, backend `CourseLanguage`)
  nomdan aniqlanmaydi — nom erkin matn ("Ingliz tili", "ingilis"…), shuning uchun formada
  ro'yxatdan tanlanadi. Bo'sh (`null`) — til kursi emas (Matematika, Fizika). Har tilning
  backendda brauzer nutq tegi bor (`en-US` …) — talaffuz mashqi shu bilan ishlaydi.
- **Lug'at faqat til kursida:** tilsiz kursda studiya "Lug'at" turini ko'rsatmaydi, backend
  ham rad etadi (vazifa yaratishda va bo'lim qo'shish/tahrirlashda, 400).

- Guruh darajani tugatgach **o'sha kursning** keyingi darajasiga o'tadi
  (boshqa kursga sakramaydi). Keyingisi bo'lmasa guruh `COMPLETED`.
- Yangi daraja formasida tartib raqami so'ralmaydi: u fonda "oxirgi + 1" bo'lib
  yuboriladi, joyini jadvaldagi ▲/▼ bilan o'zgartirish mumkin.
- Formada **oyiga** darslar soni so'raladi; backendga `lessonCount = oyiga × oylar`
  yuboriladi (ostida "Jami: N ta dars" ko'rinadi). Tahrirlashda teskari hisoblanadi.
  Jadvaldagi "Darslar soni" — jami son.
- Daraja o'chirilgach qolganlari 1..n qilib qayta raqamlanadi.

## Kurs, o'qituvchi va guruh

- **O'qituvchi formasi** — "Kurslar" belgilari (`courseIds`). Backend ularni
  `TeacherDto.courses` qilib qaytaradi; tahrirlashda ro'yxat to'liq almashtiriladi.
- **Guruh formasi** — maydonlar tartibi: nom → filial → daraja → sana → kun turi →
  vaqt → xona → limit → **o'qituvchi oxirida**. Kurs alohida so'ralmaydi: u
  darajadan ma'lum. Daraja yozib qidiriladi ("Matematika · A1").
- O'qituvchi tanlagichi daraja va vaqt kiritilmaguncha yopiq. Keyin
  `GET /teacher/filter-for-group-create?…&levelId=` (tahrirlashda `groupId=`)
  faqat **shu kursdan** va shu vaqtda bo'sh o'qituvchilarni qaytaradi.
  Backend boshqa kurs o'qituvchisini `teacher.course.mismatch` bilan rad etadi.
- Mos o'qituvchi bo'lmasa tanlagichda "— Tanlang —" o'rniga "Mos o'qituvchi yo'q" turadi.
- **Majburiy maydonlar** (`FormField.required`, yulduzcha bilan) to'ldirilmaguncha
  "Saqlash" yopiq va nima yetishmasligi yoziladi — so'rov umuman ketmaydi.
- **Xona bandligi** — `GET /group/room-conflicts?branchId&room&dayType&startTime&endTime[&excludeGroupId]`.
  Bu faqat ogohlantirish: administrator baribir saqlay oladi (eski guruh yangisi
  boshlanishidan oldin tugashi mumkin).
- Diqqat: kurssiz o'qituvchi hech qaysi guruhga chiqmaydi — deploydan keyin
  mavjud o'qituvchilarga kurs belgilash kerak.

## Guruh oynasi (o'quvchilar)

- Guruhlar jadvalida **guruh nomi bosiladi** — `GroupDetailModal` ochiladi
  (alohida "o'quvchi qo'shish" tugmasi olib tashlandi).
- Oynada: guruh ma'lumoti (daraja, o'qituvchi, kunlar, xona, sana, holat,
  `soni / limit`), **guruhdagi o'quvchilar** ro'yxati (ism, telefon, chiqarish —
  sabab bilan) va **qo'shish** qidiruvi — unda guruhda bor o'quvchilar chiqmaydi.
- Har amaldan keyin oynada "✓ … qo'shildi / chiqarildi" yoziladi, ro'yxat va
  jadvaldagi son darhol yangilanadi. Guruh to'lsa qo'shish yopiladi.
- Ro'yxat `GET /enrollments?groupId=` dan (`fullName`, `phone` bilan) keladi.

## Ochiq masala: kurssiz eski darajalar

Kurslardan oldin yaratilgan darajalarda `course` bo'sh. Ular `/courses` da
ko'rinmaydi, va `Level.course` majburiy bo'lgani uchun ularni tahrirlash ham
xato beradi. Production'da shunday darajalar bo'lsa, ularni bitta kursga
biriktirish kerak (bir martalik ommaviy yozuv — ruxsat so'rab qilinadi).
