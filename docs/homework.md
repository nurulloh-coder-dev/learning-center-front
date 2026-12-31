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
`RequireHomeworkManagement`. Bu qulaylik; himoya backendda —
`HomeworkController` `hasAuthority('HOMEWORK_MANAGEMENT')` bilan yopilgan.

## Ekranlar

| Yo'l | Kim | Nima |
| --- | --- | --- |
| `/homework` | `HOMEWORK_MANAGEMENT` ruxsati borlar | **Vazifalar ombori**: kurs → daraja → vazifalar (pastda) |
| `/homework/new` | ↑ | Studiya, yangi vazifa — hammasi bitta `POST` bilan yaratiladi |
| `/homework/:id` | ↑ | Studiya, tahrirlash — nom va har bo'lim **alohida** saqlanadi |
| `/homework/do/:assignmentId` | o'quvchi | Bajarish; kirish — dashboarddagi "Uy vazifalari" kartasi |

### Ombor: kurs → daraja → vazifalar

- Ochiluvchi ro'yxat (dropdown) yo'q. Avval **kurs kartalari** nuqtali "kanvasda" (Railway'dagidek):
  bitta bo'lsa o'rtada, ko'p bo'lsa yonma-yon tiziladi va qatorga o'tadi. Keyin shu kursning
  **daraja kartalari** — har birida vazifa soni. Keyin **ro'yxat** va nom bo'yicha qidiruv.
- **Bitta kurs yoki bitta daraja bo'lsa — o'sha qadam ko'rsatilmaydi.**
- Tanlov manzilda: `/homework?course=…&level=…` — "Orqaga" va tahrirlagichdagi qaytish
  havolasi shu darajaga qaytaradi. "Yangi vazifa" shu kurs va darajani oldindan to'ldiradi —
  studiyada ular qayta so'ralmaydi, faqat "Kurs · Daraja" yozuvi va "O'zgartirish" turadi.
  Saqlangan vazifada kursni almashtirish ko'rsatilmaydi (backend ko'chirmaydi), daraja esa
  shu kurs ichida almashadi.
- Lug'at bo'limi faqat **tili belgilangan** kursda: tilsiz kursda (Matematika…) bo'lim turlari
  orasida "Lug'at" yo'q, backend ham rad etadi. Kurs tili — `docs/courses.md`.
- Vazifa (yoki "Yangi vazifa") **yangi brauzer oynasida (tab)** ochiladi (`openStudio`).
  Studiyada saqlangan narsa ombor oynasida o'zi yangilanadi: `lib/homeworkSync.ts`
  (`BroadcastChannel`) — ombor xabarni olib ro'yxatni qayta so'raydi.
- Kursning hamma vazifasi **bitta so'rov** bilan olinadi (`GET /homework?courseId=…&size=200`);
  daraja sonlari va ro'yxat shundan hisoblanadi. Bitta kursda 200 dan ortiq vazifa bo'lsa,
  ortig'i ko'rinmaydi — shunda backendga daraja bo'yicha son beradigan endpoint kerak bo'ladi.
- Mantiq: `useHomeworkStorage`; ko'rinish: `ChoiceCanvas`, `StorageChoices`, `StoragePath`,
  `StorageList`; manzil: `lib/storagePath.ts`.

### Studiya (o'qituvchi tahrirlagichi)

- **Butun ekran**, chap menyusiz. Yuqorida: "← Ombor", nomi, kurs · daraja, saqlash.
  Ostida bo'lim yorliqlari (rangli belgi: Lug'at `Aa`, Test `✓`, Bo'shliq `_ _`;
  sariq nuqta — saqlanmagan, qizil — xato) va "+ Bo'lim qo'shish".
- Avval **bo'lim turi** tanlanadi (katta uch karta). Keyin ekran **ikkiga bo'linadi**:
  **chapda o'quvchi ko'radigan sahifa**, **o'ngda uni to'ldirish**. Chapdagisi — bajarish
  oynasidagi komponentlarning o'zi (`McStep`, `GapStep`, `VocabStepView`), qoralamadan
  jonli chiziladi (`lib/previewView.ts`): yozilgan har harf darhol chiqadi.
- O'ngdagi har blok (test sahifasi, bo'shliq sahifasi, lug'at so'zi) chapdagi bitta
  sahifaga mos (`data-block`, `hooks/useActiveBlock.ts`): o'qituvchi yuqoriga aylantirsa
  yoki boshqa blokka bossa, chapda o'shaning sahifasi. Chapdagi ‹ › o'ngni ham suradi.
- **Test:** "Yangi savol" — **yangi sahifa** (o'quvchi har savolni alohida sahifada ko'radi);
  bitta matnga bir nechta savol uchun — sahifa ichidagi "Shu sahifaga yana savol".
  **Ko'pi bilan 6 ta variant** (`MAX_OPTIONS`) — faqat frontendda, backend tekshirmaydi.
- **Lug'at** ko'rinishida mashq turi tanlanadi (Rasm / Yozish / Juftlash / Talaffuz).
- **Lug'at:** so'z, transkripsiya, muqobil yozilish, uch til tarjimasi, rasm havolasi.
  "Ro'yxatdan qo'shish" — `so'z; o'zbekcha; ruscha; inglizcha; transkripsiya` qatorlari.
  "Rasmli" yoqilsa har so'zga rasm majburiy.
- **Test:** sahifalar; har sahifada ixtiyoriy matn / rasm / audio (chip bilan qo'shiladi)
  va savollar. To'g'ri variant — radio. `answerIndex` faqat yuborishdan oldin variant
  kalitidan hisoblanadi, shuning uchun variant surilsa yoki o'chirilsa adashmaydi.
- **Bo'shliq:** o'qituvchi ichki belgilarni (`[!…!]`, `[?…?]`) **ko'rmaydi** va matnni
  **to'xtovsiz yozadi** — bitta maydon, rejim almashtirish yo'q. Bo'shliq qilish: **avval
  tugma** ("Yoziladigan" yoki "Tanlanadigan bo'shliq"), **keyin matndagi so'z** bosiladi
  (Esc yoki tugmaning o'zi — bekor). So'z oldindan belgilangan bo'lsa — tugmaning o'zi yetadi. Bo'shliq so'zi matnning o'zida rangli fon bilan turadi (`GapHighlighter`:
  orqada matn nusxasi, ustida shaffof `textarea` — inline `style` kerak emas). Kursor
  bo'shliq so'ziga tushsa — sozlamasi (variantlar, olib tashlash); bo'shliq ichida boshqa
  tugma bosilsa — turi almashadi. Matn ostida bo'shliqlar ro'yxati (bosilsa o'sha so'zga).
  Tanlovda to'g'ri javob — o'sha so'z, yana 1–2 ta variant (**jami ko'pi bilan 3**,
  `MAX_CHOICE_OPTIONS`); to'g'risining o'rni variantlardan hisoblanadi, doim birinchi emas.
  O'quvchi ro'yxatida bo'sh qator — "…" yo'q. So'zlar bankida ✕ tugmasi yo'q: to'ldirilgan
  joyga boshqa so'z bosilsa — almashadi, eskisi bankka o'zi qaytadi.
  Matn tahrirlansa, bo'shliqlar o'z so'zida qoladi; so'zi o'chsa — bo'shliq ham (ogohlantirish).
  Belgili matn `lib/gapComposer.ts` da yig'iladi; xato matnlarida ham belgilar o'rniga so'z.
  "So'zlar bankini ko'rsatish" yonida (i) — nima qilishini tushuntiradi.
  "Matndan sahifalar" — `---` qatori yangi sahifa boshlaydi (backend `---` ni ko'rmaydi).
- Saqlashdan oldin tekshiruv (`lib/contentDraft.ts` → `validateDraft`, `lib/gapSyntax.ts`).
- **Id'lar saqlanadi.** Mavjud element tahrirlansa id qaytariladi — o'quvchi natijalari
  shu id'ga bog'langan. Test: `contentDraft.test.ts`.

### O'quvchi

- Bosh sahifada **eng tepada** hozirgi guruhning oxirgi vazifasi
  (`GET /student/assignment?groupId=`), foiz chizig'i bilan — o'quvchi kirgan zahoti shuni ko'radi.
  Davomat va profil sarlavhasi ham shu guruh bo'yicha.
- Guruh **sozlamalarda** almashtiriladi: kartalar (`GET /student/groups`) — guruh, o'qituvchi,
  xona, daraja, hozirgi dars. Bir nechta guruhda bittasi "Hozir tanlangan", qolganlarida
  "Shu guruhga o'tish". Bitta guruhda belgi ham, tugma ham yo'q, `groupId` baribir yuboriladi.
- Tanlov brauzerda saqlanadi (`shared/lib/activeGroup.ts`, `shared/hooks/useActiveGroup.ts`;
  kalitda foydalanuvchi va markaz) — backend uni saqlamaydi, frontend `groupId` ni so'rovga qo'shadi.
- O'quvchi ekranlarida (bosh sahifa, vazifa bajarish, sozlamalar) tepadagi til tanlagich yo'q —
  til faqat sozlamalarning "Ko'rinish" bo'limida (`AppShell` → `showLocaleSwitch={false}`).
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
| `GET /student/groups` | O'quvchining guruh kartalari (eng eski yozilish birinchi) |
| `GET /student/assignment?groupId=` | Shu guruhning oxirgi vazifasi, foizi bilan; vazifa yo'q — bo'sh tana; boshqa guruh — 404 |
| `GET /student/assignment/{id}` | Javoblari yashirilgan ko'rinish + har bo'limning eng yaxshi natijasi |
| `POST /attempt` | Bitta bo'limni topshirish |
| `POST /image/homework` | Vazifa rasmi (jpg/png, ≤ 2 MB) → `imageUrl`; avval `compressImage` bilan kichraytiriladi |
| `POST /audio/homework` | Test sahifasi audiosi (mp3/m4a, ≤ 15 MB) → `key` (`audioKey` ga) va `url` |

**Yuklash** (`components/MediaFields.tsx`): rasm — test, bo'shliq va rasmli lug'atda "Rasm
yuklash" (havola maydoni ham qoladi); audio — testda "Audio yuklash", kalit o'qituvchiga
ko'rsatilmaydi. Shu oynada yuklangan audio tahrirlagichda va chapdagi ko'rinishda o'ynaydi
(`lib/audioUrls.ts`); serverdan kelgan eski audio uchun havola yo'q — "Audio biriktirilgan"
yozuvi turadi. S3 fayllari `Cache-Control: public, max-age=31536000, immutable` bilan.
Spring'ning multipart chegarasi `MAX_FILE_SIZE` muhit o'zgaruvchisida (sukut 10 MB).

## Hali yo'q (backend)

- **Kurs tili** (`courseLanguage`) — talaffuz uchun. Yo'qligida brauzer tili ishlatiladi.
- **Muddat** (`dueAt`) — yo'q, shuning uchun "kechikkan" holati ko'rsatilmaydi.
- **Bo'limlar tartibini o'zgartirish** — endpoint yo'q; yangi bo'lim oxiriga qo'shiladi.
- **`AttemptDto.results`** joriy urinish natijasini qaytaradi, spec bo'yicha eng yaxshisi kerak.
- **Saqlashdagi tekshiruv** (bitta `*`, rasmli lug'atda rasm) backendda yo'q — frontend to'xtatadi.
- Ro'yxat har vazifani bo'limlari bilan qaytaradi — yengil ro'yxat javobi kerak bo'ladi.
