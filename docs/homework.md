# Uy vazifalari

O'qituvchi vazifani bir marta tuzadi, backend uni darsga qarab guruhlarga o'zi beradi,
o'quvchi sahifama-sahifa bajaradi va darhol natija ko'radi. Manba hujjat — "Homework
module: frontend specification" (2026-12-28).

## Qanday beriladi

Dars ochilganda backend nomi `"{oy}.{dars raqami}"` bo'ladi (masalan `1.1`). Shu kurs va
darajada **xuddi shu nomli** vazifa bo'lsa, u o'sha guruhga beriladi
(`HomeworkAssignmentService`). Shuning uchun tahrirlagichda nom yonida izoh turadi.
Oldin ochilgan darslarga keyin yaratilgan vazifa avtomatik berilmaydi.

## Kim ko'radi

**Vazifalar ombori** (`/homework`, menyudagi band) — faqat tokenidagi `permissions`
ro'yxatida `HOMEWORK_MANAGEMENT` bor odamga, **roli qanday bo'lishidan qat'i nazar**
(o'qituvchi, administrator; super admin ham bundan mustasno emas). Ruxsatni
berish va olish — backendda (`Permission` enum'i, `UserOrganization.permissions`);
super-admin formasidagi ruxsat belgilari ro'yxatiga u ataylab qo'shilmagan.
Tekshiruv: `canManageHomework` (`src/app/routes/routeAccess.ts`),
`RequireHomeworkManagement`. Bu ham HIMOYA EMAS — backenddagi `HomeworkController`
hozir rol bo'yicha ochiq (`SUPER_ADMIN`, `ADMINISTRATOR`, `TEACHER`); uni
`hasAuthority('HOMEWORK_MANAGEMENT')` ga o'tkazish kerak.

## Ekranlar

| Yo'l | Kim | Nima |
| --- | --- | --- |
| `/homework` | `HOMEWORK_MANAGEMENT` ruxsati borlar | **Vazifalar ombori**: kurs, daraja, nom bo'yicha filtr |
| `/homework/new` | ↑ | Yangi vazifa — hammasi bitta `POST` bilan yaratiladi |
| `/homework/:id` | ↑ | Tahrirlash — nom va har bo'lim **alohida** saqlanadi |
| `/homework/do/:assignmentId` | o'quvchi | Bajarish; kirish — dashboarddagi "Uy vazifalari" kartasi |

### O'qituvchi tahrirlagichi

- Bo'lim = karta: rangli belgi (Lug'at `Aa`, Test `✓`, Bo'shliq `_ _`), soni, holati
  ("Saqlanmagan", "O'zgartirilgan", "N ta xato"). Bosilsa ochiladi.
- **Lug'at:** so'z, transkripsiya, muqobil yozilish, uch til tarjimasi, rasm havolasi.
  "Ro'yxatdan qo'shish" — `so'z; o'zbekcha; ruscha; inglizcha; transkripsiya` qatorlari.
  "Rasmli" yoqilsa har so'zga rasm majburiy.
- **Test:** sahifalar; har sahifada ixtiyoriy matn / rasm / audio (chip bilan qo'shiladi)
  va savollar. To'g'ri variant — radio. `answerIndex` faqat yuborishdan oldin variant
  kalitidan hisoblanadi, shuning uchun variant surilsa yoki o'chirilsa adashmaydi.
- **Bo'shliq:** matn ustida "[!…!]" va "[?…?]" tugmalari belgilangan so'zni o'raydi;
  pastda jonli ko'rinish (raqam va to'g'ri javob bilan). Sintaksis xatosi sahifa ostida.
  "Matndan sahifalar" — `---` qatori yangi sahifa boshlaydi (backend `---` ni ko'rmaydi).
- Saqlashdan oldin tekshiruv (`lib/contentDraft.ts` → `validateDraft`, `lib/gapSyntax.ts`).
- **Id'lar saqlanadi.** Mavjud element tahrirlansa id qaytariladi — o'quvchi natijalari
  shu id'ga bog'langan. Test: `contentDraft.test.ts`.

### O'quvchi

- Dashboard tepasida vazifalar (`GET /student/assignments`), foiz chizig'i bilan.
- Vazifa sahifasi: bo'limlar ro'yxati va umumiy foiz; bo'lim bosilsa — bitta oyna:
  "3 / 12", chiziq, Orqaga / Keyingi, oxirida "Tugatish". Javoblar faqat brauzerda
  turadi, bo'lim **bitta** `POST /attempt` bilan topshiriladi.
- Javobsiz savol bilan "Tugatish" avval ogohlantiradi. Lug'atda esa har mashqqa javob
  shart — qadam to'lmaguncha "Keyingi" yopiq.
- **Lug'at tartibi — mashq bo'yicha:** avval hamma so'zga rasm, keyin yozish (kataklar
  grapheme bo'yicha), juftlash (5 tadan), talaffuz. Natijani frontend tekshiradi va faqat
  `"true"/"false"` yuboradi (`lib/normalize.ts` backend bilan bir xil).
- **Talaffuz:** Web Speech API, `lang = courseLanguage` (hozir yo'q → brauzer tili).
  Safari/Firefox'da aniq xabar va "O'tkazib yuborish" (xato hisoblanadi).
- **Bo'shliq:** so'zlar banki — chip fokusdagi yoki birinchi bo'sh joyga tushadi,
  ishlatilgani xiralashadi, ✕ qaytaradi. Tanlovli bo'shliq — ro'yxat.
- Natija: har savol/bo'shliq yashil-qizil, foiz, urinish raqami, "Qayta ishlash".
  To'g'ri javob ko'rsatilmaydi (backend ham bermaydi).
- Topshirgach vazifa ko'rinishi darhol qayta so'ralmaydi: backend variantlarni har
  so'rovda aralashtiradi va ochiq sahifa o'zgarib qolardi. Bo'limlar ro'yxatiga
  qaytganda yangilanadi.

## Endpointlar

| So'rov | Nima uchun |
| --- | --- |
| `GET /homework?courseId&levelId&title&page` | Ro'yxat (nom — qisman moslik) |
| `GET /homework/{id}` | Tahrirlagich (javoblar bilan — faqat o'qituvchiga) |
| `POST /homework` | Yaratish (`contents` bo'sh bo'lmasin) |
| `PUT /homework/{id}` | Nom, kurs, daraja |
| `PUT /homework/{id}/content` | Bitta bo'limni qo'shish (`id: null`) yoki tahrirlash |
| `DELETE /homework/{id}/content/{contentId}`, `DELETE /homework/{id}` | O'chirish |
| `GET /student/assignments` | O'quvchining vazifalari, foizi bilan |
| `GET /student/assignment/{id}` | Javoblari yashirilgan ko'rinish + har bo'limning eng yaxshi natijasi |
| `POST /attempt` | Bitta bo'limni topshirish |

## Hali yo'q (backend)

- **Rasm va audio yuklash.** `POST /image/upload` foydalanuvchining profil rasmini
  almashtiradi — vazifa uchun yaramaydi. Hozircha rasm havolasi va audio kaliti qo'lda.
- **Kurs tili** (`courseLanguage`) — talaffuz uchun. Yo'qligida brauzer tili ishlatiladi.
- **Muddat** (`dueAt`) — yo'q, shuning uchun "kechikkan" holati ko'rsatilmaydi.
- **Bo'limlar tartibini o'zgartirish** — endpoint yo'q; yangi bo'lim oxiriga qo'shiladi.
- **`AttemptDto.results`** joriy urinish natijasini qaytaradi, spec bo'yicha eng yaxshisi kerak.
- **Saqlashdagi tekshiruv** (bitta `*`, rasmli lug'atda rasm) backendda yo'q — frontend to'xtatadi.
- Ro'yxat har vazifani bo'limlari bilan qaytaradi — yengil ro'yxat javobi kerak bo'ladi.
