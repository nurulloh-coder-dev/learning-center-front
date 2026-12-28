# Frontenddan backendga: kerakli API'lar

Bu ro'yxat "nima yozamiz?" degan savolga javob. Har bandda **qaysi ekran
kutayotgani**, **taklif qilinayotgan imzo** va **nega aynan shunday** yozilgan.

Xatolar va xavfsizlik masalalari alohida faylda:
[`backend-notes.md`](backend-notes.md).

## O'zgarishlarni bizga qanday yuborish (savolga javob)

**Eng yaxshisi — OpenAPI.** Loyihada `springdoc-openapi-starter-webmvc-ui`
allaqachon bor va `swagger-ui` yoqilgan. Ya'ni `GET /v3/api-docs` tayyor
JSON beradi. Shuni bersangiz yetadi:

- u **doim kod bilan bir xil** — qo'lda ko'chirishda unutiladigan maydon
  bo'lmaydi;
- undan biz TypeScript tiplarini **avtomatik** generatsiya qilamiz, ya'ni
  DTO o'zgarsa kompilyator qaysi ekran buzilganini o'zi ko'rsatadi;
- enum'lar, majburiy/ixtiyoriy maydonlar, status kodlar — hammasi ichida.

Faqat bitta shart: whitelist'dagi `/swagger**` naqshi Spring Boot 4 da
ishlamaydi (`backend-notes.md`, 2-band). `/v3/api-docs/**` va
`/swagger-ui/**` deb yozilsa, ochiladi.

Buni CI'da faylga yozib, repo'ga qo'yish ham mumkin — o'shanda bizga URL
ham kerak bo'lmaydi.

**Ikkinchi variant (hozir qilayotganingiz):** controller imzosi + DTO
record'lari. Bu ham ishlaydi, faqat ikki narsa bilan:

1. **Enum'ni ham qo'shing.** Masalan oxirgi xabarda `InvoiceType type`
   keldi, lekin `InvoiceType` ning qiymatlari yo'q — biz uni tipga
   yozolmaymiz va ekranda ko'rsatolmaymiz.
2. **Nima O'ZGARGANINI yozing**, butun faylni emas: "InvoiceDto ga `type`
   qo'shildi, `/invoice/return` paydo bo'ldi" — bitta qator bizga butun
   controller'dan ko'ra foydaliroq.

**Kerak emas:** matn bilan tushuntirish ("hisobni qaytaradigan endpoint
qildim"). Nomi, parametri va javobi bo'lmasa, baribir so'rashga to'g'ri
keladi.

---

## Hal qilinganlar ✅ (commit `0cf0826`, branch `N`)

Backend katta yangilanish qildi. Kodda tekshirildi:

| Nima | Holati |
| --- | --- |
| `@RestControllerAdvice` + xato shakli | ✅ `GlobalExceptionHandler`, `{timestamp, errorCode, message, path}` |
| Xato matnini tarjima qilish | ✅ `Accept-Language` bo'yicha (biz endi shu sarlavhani yuboramiz) |
| `LessonDto` ga `lessonName` | ✅ `lessonNumber` dan alohida maydon bo'lib qo'shildi |
| `EnrollmentDto` ga `id` | ✅ guruhdan chiqarish endi mumkin |
| `BranchController` + to'ldirilgan DTO'lar | ✅ super-admin paneli ochildi |
| `OrganizationController` | ✅ ro'yxatdan o'tish oqimi mumkin bo'ldi |
| Parol generatsiyasi (`Generator`) | ✅ qo'shildi |

Frontend tomondan qilingani: `apiFetch` endi `Accept-Language` yuboradi va
`errorCode` ni `ApiError.code` ga oladi; validatsiya xatolari (maydon →
xabar xaritasi) ham o'qiladi; darslar jadvali `lessonName` ga o'tdi.

### 🔴 Parol = tug'ilgan sana: buni qayta ko'rib chiqing

Javob keldi: generatsiya o'rniga **tug'ilgan sana** parol bo'lar ekan. Bu
ishlaydi va yetkazish muammosini yopadi, lekin bitta natijasi bor va u
jiddiy.

**Tug'ilgan sana tizimning o'zida ochiq turibdi.** `GET /student` har bir
o'quvchining `phone` va `birthDate` ini qaytaradi, admin panelidagi
o'quvchilar jadvalida ikkalasi yonma-yon ustun bo'lib ko'rinadi. Ya'ni
parol = tug'ilgan sana bo'lsa, o'sha jadval **hammaning login va parolini
ko'rsatib turadigan ro'yxatga** aylanadi.

Bunga `@PreAuthorize` yo'qligi qo'shiladi (1-band): hozir **istalgan**
kirgan foydalanuvchi — bitta o'quvchi ham — `GET /student` ni chaqirib,
butun markazning hisoblarini oladi. Ikkalasi birga ishlaganda bu
autentifikatsiyani butunlay chetlab o'tish demak.

Tug'ilgan sana o'zi ham sir emas: sinfdoshlar, o'qituvchi, ota-ona biladi.

**Taklif** — g'oyani tashlash shart emas, uni *vaqtinchalik* qilish yetadi:

1. tug'ilgan sana faqat **birinchi kirish** uchun ishlasin;
2. `/auth/me` yoki token claim'ida **`mustChangePassword: true`** kelsin —
   biz o'sha foydalanuvchini boshqa ekranga qo'ymay, parol almashtirish
   formasiga yo'naltiramiz;
3. `@PreAuthorize` qo'yilib, o'quvchilar ro'yxati xodimlarga cheklansin.

Shu uchtasi bo'lsa, xavf yo'qoladi.

**Format — javob keldi: `14.02.2007`** (kun.oy.yil). Frontendda ikki joyga
izoh qo'yildi: kirish sahifasida ("birinchi marta kirayotgan bo'lsangiz,
parol — tug'ilgan sanangiz shu ko'rinishda") va admin panelida o'quvchi
qo'shish formasida (adminga aytish uchun).

Shuning uchun **format o'zgarsa xabar bering** — u endi uch tildagi matnda
yozilgan va foydalanuvchiga ko'rsatiladi.

> Loyiha egasi bu parolni vaqtinchalik deb qaror qildi: foydalanuvchi keyin
> sozlamalardan o'zgartira oladi. Yuqoridagi tavsiya kuchida qoladi —
> **hech narsa o'zgartirishga majburlamaydi**, shuning uchun ko'pchilik
> o'zgartirmaydi. `mustChangePassword` qo'shilsa, frontend uni bir qatorda
> qo'llaydi.

### Super-admin panelini ulaganda topilganlar (P0)

Panel yozildi va `GET/POST/PUT /organizations` hamda `/branch` CRUD ulandi.
Ulash paytida to'rtta muammo chiqdi.

**1. 🔴 `Generator.generatePassword()` ochiq parolni YO'QOTADI**

```java
public String generatePassword() {
    …
    return passwordEncoder.encode(sb);   // ← faqat hash qaytadi
}
```

Ochiq matn `sb` metod ichida qolib ketadi va hech qayerga chiqmaydi.
Ya'ni generatsiya qilingan parolni **hech kim hech qachon bila olmaydi** —
na foydalanuvchiga aytish, na Telegramga yuborish mumkin. Bu bilan
"avtomatik generatsiya" g'oyasining o'zi ishlamaydi.

Kerak: metod **ochiq matnni** qaytarsin, saqlashda esa alohida
`passwordEncoder.encode(...)` chaqirilsin. Ochiq matn faqat javobga
(bir marta) va logdan tashqariga chiqsin.

Yana: parol UUID satridan olinadi, ya'ni alifbosi faqat `0-9a-f` va
uzunligi 8 — bu kutilganidan ancha zaif. `SecureRandom` + kengroq alifbo,
10-12 belgi bo'lsin (`Random` ham `SecureRandom` ga almashtirilsin).

**2. 🔴 `OrganizationService.delete` bo'sh, lekin 204 qaytadi**

```java
@Override
public void delete(String id) {
}
```

`DELETE /api/v1/organizations/{id}` hech narsa qilmay `204 No Content`
qaytaradi. Frontend uchun bu "muvaffaqiyatli o'chirildi" degani.

Shu sababli **panelda tashkilotni o'chirish tugmasi ataylab qo'yilmadi** —
aks holda foydalanuvchi "o'chdi" deb o'ylab, sahifani yangilaganda yozuvni
joyida ko'rardi. Metod to'ldirilgach (boshqa entity'lardagi kabi
`setDeleted(true)`) tugmani qo'shamiz.

**3. 🟠 `OrganizationService.create` super-admin YARATMAYDI**

Kelishuvga ko'ra tashkilot bilan birga super-admin yaratilishi kerak edi.
`OrganizationService` ga `UserService` va `Generator` inject qilingan,
lekin `create` da ular **umuman ishlatilmagan** — faqat `Organization`
saqlanadi.

Ya'ni hozir tashkilot yaratilsa, unga kira oladigan odam paydo bo'lmaydi.
(Bu ish boshqa branchda bo'lsa, ayting — `N` da yo'q.)

Yaratilganda javobda **vaqtinchalik parol** qaytarilishi ham kerak
(C-1 bandi), aks holda 1-banddagi muammoga qaytamiz.

**4. 🟠 `BranchDto` da tashkilot ham, aloqa ma'lumoti ham yo'q**

```java
public record BranchDto(
//        OrganizationDto organization,     ← izohga olingan
        String id, BigDecimal chargeForMonth, String name, String address, …
```

- **`organization` izohda** — filial qaysi tashkilotga tegishli ekanini
  ro'yxatdan bilib bo'lmaydi. Super-admin panelida filiallar bitta yassi
  ro'yxat bo'lib turibdi, tashkilot bo'yicha guruhlab ham, filtrlab ham
  bo'lmaydi. Kamida `organizationId` (yoki `organizationName`) kerak.
- **`GET /branch` da `organizationId` filtri yo'q** — yuqoridagi bilan bir
  masala.
- `Branch` entity'sida **`email` va `phone` bor**, lekin `BranchDto`,
  `BranchCreateDto`, `BranchUpdateDto` — uchalasida ham yo'q. Ya'ni
  filialning telefoni va emailini na kiritib, na o'qib bo'ladi.

### Shu yangilanishdan keyin qolgan savollar

1. **`InvoiceType` qiymatlari qanday?** Ma'nosi tushuntirildi (2-band), lekin
   enum konstantalarining **nomlari** hali aytilmagan va kod `N` ga merge
   bo'lmagan. Shuning uchun frontendda `type` — union emas, oddiy `string`
   va jadvalda serverdan kelgan nom shundoq ko'rsatiladi (`PAYMENT`,
   `RETURN` …). Qiymatlarni yuboring — tarjima qilib, nishon (badge) qilamiz.

   **Buning ko'rinadigan oqibati:** qaysi yozuv qaytarim ekanini bilmagani
   uchun interfeys **qaytarim yozuvining o'zida ham "Qaytarish" tugmasini
   ko'rsatadi**. Qiymatlar ma'lum bo'lgach bu bir qatorda yopiladi.

2. ✅ **`POST /invoice/return?studentId=` — tushunarli.** O'quvchi oylik
   to'lovni to'lab, oy o'rtasida ketsa (masalan sayohatga), markaz qolgan
   pulni qaytaradi: o'tilgan darslar puli ushlab qolinadi, qolgani
   qaytariladi va bu daromaddan ayiriladi.

   Frontendda ulandi: to'langan hisob qatorida "Qaytarish" tugmasi,
   tasdiqlash oynasi summani **oldindan ko'rsatmaydi** (uni server
   hisoblaydi), natija esa javobdan olinib ekranda yoziladi.

   **Qo'shimcha so'rov — daromad xulosasi.** "Qaytarilganni daromaddan olib
   tashlash kerak" dedingiz. Buni mijozda hisoblab bo'lmaydi: ro'yxat
   sahifalangan, ya'ni bizda faqat 15 ta yozuv bo'ladi va yig'indi yolg'on
   chiqadi. Kerak:

   ```java
   GET /invoice/summary?from=&to=   → InvoiceSummaryDto
   public record InvoiceSummaryDto(BigDecimal paid, BigDecimal returned,
                                   BigDecimal net, long count) {}
   ```

   Shu bo'lsa, to'lovlar sahifasining tepasiga "kirim / qaytarim / sof"
   kartalarini qo'yamiz — monitoring uchun aynan shu kerak edi.
3. **`Student.balance`** paydo bo'ldi va hisob yaratilganda oshyapti.
   Uni ekranda ko'rsatamizmi? Manfiy balans "qarzdor" degani bo'ladimi?
4. **`UserCreateDto` ga `branchId` va `organizationId` qo'shildi** —
   ular majburiymi? Admin panelidan o'quvchi qo'shganda biz ularni qayerdan
   olamiz? Tavsiyamiz: kirgan foydalanuvchining branch'i tokendan olinsin,
   mijoz yubormasin.
5. **`AttendanceStatus` dan `LATE` olib tashlandi.** Bazada eski `LATE`
   yozuvlari bo'lsa, ularni o'qishda `IllegalArgumentException` chiqadi.
   Toza bazada muammo yo'q — tekshirib qo'ying.

---

Ikki qismga bo'lingan:

- **A qism — umumiy ulanish.** Bular ayrim ekranga emas, **butun ilovaga**
  tegishli: bularsiz frontend backendga to'g'ri ulanolmaydi.
- **B qism — ayrim ekranlar.** Ekran tayyor, ma'lumot yo'q.

Ustuvorlik:

| Belgi | Ma'nosi |
| --- | --- |
| **P0** | Busiz frontend ishlay olmaydi yoki noto'g'ri ishlaydi |
| **P1** | Ekran tayyor, faqat ma'lumot yo'q — bo'sh holat ko'rsatib turibmiz |
| **P2** | Keyingi bosqich, hozir shoshilinch emas |

---

# A qism — umumiy ulanish

## P0-0. Parol hayot sikli — ✅ hal qilinmoqda (avtomatik generatsiya)

**Backend javobi: parol avtomatik generatsiya qilinadi.** Muammoni to'g'ri
tushunilgan — quyida faqat frontend uchun qolgan savollar.

Muammoning o'zi shunday edi: butun `service/` papkasida `setPassword`
**bitta joyda** chaqiriladi — `AuthService.changePassword` da.
`UserCreateDto(fullName, phone, birthDate, role)` da parol maydoni yo'q,
`UserService.create` esa mapper'dan kelgan entity'ni shundoq saqlaydi.
`User.password` esa `@Column(nullable = false)` — ya'ni panel orqali
o'quvchi qo'shilganda insert **umuman o'tmaydi** va (xato ushlagichi
bo'lmagani uchun) 500 qaytadi.

Avtomatik generatsiya buni yopadi. Frontend uchun uchta savol qoldi:

**1. Generatsiya qilingan parol qayerga boradi?**

Agar u hech qayerga qaytmasa, muammo o'z holicha qoladi: admin o'quvchiga
aytadigan parolni bilmaydi. Ikki ishlaydigan variant bor:

- **Javobda bir marta qaytariladi** — `POST /student` javobiga
  `temporaryPassword` qo'shiladi. Biz uni modalda ko'rsatamiz: nusxa olish
  tugmasi va "bu parol boshqa ko'rsatilmaydi" ogohlantirishi bilan.
- **SMS orqali yuboriladi** — biz shunchaki "parol SMS orqali yuborildi"
  deb yozamiz. SMS integratsiyasi bormi?

Qaysi biri bo'lsa ayting — forma shunga qarab yasaladi.

**2. Parol qanday generatsiya qilinadi?**

Telefon raqami, tug'ilgan sana yoki `12345678` kabi qat'iy qiymat
bo'lmasin — bularning barchasi taxmin qilinadi va bitta odam boshqasining
hisobiga kiradi. Kamida 10-12 belgi, tasodifiy (`SecureRandom`).

**3. Birinchi kirishda parolni almashtirish majburiymi?**

Agar ha bo'lsa, `/auth/me` javobiga yoki token claim'iga
`mustChangePassword: true` qo'shing — biz o'sha foydalanuvchini boshqa
ekranga qo'ymay, to'g'ridan-to'g'ri parol almashtirish formasiga
yo'naltiramiz.

**Yana kerak:** administrator uchun parolni tiklash (eski parolsiz) —
o'quvchi parolini unutsa, hozir hech qanday yo'l yo'q, chunki
`/auth/change-password` eski parolni talab qiladi.

```java
@PostMapping("/user/{id}/reset-password")
@PreAuthorize("hasRole('ADMINISTRATOR')")
public ResponseEntity<TemporaryPasswordDto> resetPassword(@PathVariable String id) { … }
```

## P0-0b. Birinchi administrator — ✅ hal qilinmoqda (organization bilan birga)

**Backend javobi: super-admin organization bilan birga yaratiladi.**

Frontend uchun qolgan savollar:

**1. Birinchi organization o'zi qanday yaratiladi?**

- Ochiq endpoint orqalimi (`POST /organization` — ro'yxatdan o'tish)? Unda
  bizga **ro'yxatdan o'tish ekrani** kerak: markaz nomi, telefon, email +
  super-admin ma'lumotlari. Ayting — yasaymiz.
- Yoki qo'lda / migratsiya orqalimi? Unda ekran kerak emas.

Agar ochiq bo'lsa, u whitelist'ga qo'shilishi va **rate limit** qo'yilishi
kerak — aks holda istalgan kishi cheksiz organization yaratadi.

**2. Super-admin nimani boshqaradi?** Bitta organization ichidagi
filiallarnimi, yoki barcha organization'larnimi? Super-admin paneli shunga
qarab boshqacha bo'ladi.

⚠️ Hozirgi `DataInitializer` dagi parol **kodda ochiq yozilgan** va admin
telefoni `"1"`. Uni productionda yoqmang — faqat `@Profile("dev")` ostida,
parol esa env'dan.

## P0-0c. 🔴 Organization qo'shilsa — ma'lumot ajratilishi SHART

Bu eng muhim band, chunki uni keyin tuzatish qimmatga tushadi.

Model tayyor: `User → Branch → Organization`. Yozishda ham ishlatilyapti —
`GroupService:83` guruhni `currentUser.getBranch()` bilan yaratadi.

**Lekin o'qishda hech qayerda filtr yo'q.** Tekshirdim:

```java
// GroupRepository
@Query(value = "select count(id) from groups where deleted=false", nativeQuery = true)
Optional<Integer> getCount();
```

Guruhlar ro'yxati, o'quvchilar, o'qituvchilar, darslar, to'lovlar — hech
qaysi so'rovda `branch` yoki `organization` sharti yo'q. Hozir bu bilinmaydi,
chunki tizimda bitta markaz bor.

Organization qo'shilishi bilan ahvol shunday bo'ladi: **"A" markaz
administratori "B" markazning o'quvchilarini, telefon raqamlarini va
to'lovlarini ko'radi.** Bitta `GET /student` yetadi.

Buni frontend hal qila olmaydi va qilmasligi ham kerak: mijoz tomonda
filtrlash — ma'lumot allaqachon brauzerga yuborilgani degani.

**Kerak:** har bir ro'yxat so'rovi kirgan foydalanuvchining branch'i
(super-admin uchun — organization'i) bo'yicha filtrlansin. Eng ishonchli
yo'l — Hibernate filtri yoki har so'rovga majburiy shart:

```java
where g.deleted = false and g.branch.id = :branchId
```

`getCount()` kabi native so'rovlar ham unutilmasin — ular filtrdan
o'tmaydi.

Frontend tomondan savol: **`branchId` ni biz yuboramizmi yoki backend
tokendan oladimi?** Tavsiyamiz — **backend tokendan olsin**. Mijoz
yuborsa, uni o'zgartirib boshqa markazning ma'lumotini so'rash mumkin
bo'ladi.

Agar super-admin bir nechta filialni ko'ra olishi kerak bo'lsa, o'shanda
`?branchId=` **ixtiyoriy** parametr bo'lsin va faqat super-admin uchun
ishlasin.

## P0-1. Xatolar uchun yagona javob shakli

Hozir loyihada **bitta ham `@ExceptionHandler` yo'q** (`@RestControllerAdvice`
ham). `RestException` — oddiy `RuntimeException`, uni hech kim ushlamaydi.

Natija: `ErrorType` dagi `HttpStatus` **umuman ishlatilmaydi**. Noto'g'ri parol
ham, topilmagan guruh ham, haqiqiy dastur xatosi ham — hammasi bir xil
**500** bo'lib qaytadi, ichida esa Spring'ning umumiy matni.

Frontend uchun bu eng og'riqli nuqta: foydalanuvchiga "parol xato" deb
aytolmaymiz, chunki uni "server yiqildi" dan ajrata olmaymiz.

**Kerak:**

```java
@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(RestException.class)
    public ResponseEntity<ApiErrorDto> handle(RestException ex) {
        return ResponseEntity.status(ex.getStatus())
                .body(new ApiErrorDto(ex.getErrorType().name(), messageFor(ex.getErrorType())));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorDto> handleValidation(MethodArgumentNotValidException ex) { … }
}

public record ApiErrorDto(String code, String message) {}
```

Ikkita maydonning ikkalasi ham kerak:

- **`code`** — `INVALID_PHONE_NUMBER_OR_PASSWORD` kabi barqaror kalit.
  Frontend shunga qarab qaror qiladi va o'zi **uch tilda** matn ko'rsatadi.
- **`message`** — odam o'qiy oladigan zaxira matn (log va debug uchun).

Muhim: matnni tarjima qilishga urinmang. Til tanlovi mijozda, biz
`code` ni o'zimizning `uz/ru/en` lug'atimizga bog'laymiz.

Validatsiya xatolarida qaysi maydon xato ekani ham kerak — forma o'sha
maydonni qizil qilib ko'rsatadi:

```java
public record ApiErrorDto(String code, String message, Map<String, String> fields) {}
```

---

## P0-2. `@PreAuthorize` — hozir kirgan har kim hamma narsani qila oladi

Butun `src/main/java` da `@PreAuthorize` **0 ta**, `@EnableMethodSecurity`
esa yoqilgan. `/api/v1/user/**` whitelist'dan chiqarilgani yaxshi, lekin
token olgan **o'quvchi** ham hozir `DELETE /user/{id}` yoki
`GET /student` (hamma telefonlar bilan) chaqira oladi.

Frontendda biz panellarni rol bo'yicha yashiramiz, lekin bu **bezak** —
JWT ni qo'lga olgan odam to'g'ridan-to'g'ri API ga boradi. Rol tekshiruvi
backendda bo'lishi shart.

Minimal qamrov: `POST`/`PUT`/`DELETE` — administratorga; ro'yxatlar —
xodimlarga; o'quvchi faqat o'zinikini.

Biz rol bo'yicha UI cheklovlarini shu ish tugagach kiritamiz — hozir
kiritsak, "yashirdik, lekin himoya qilmadik" degan yolg'on xavfsizlik
paydo bo'ladi.

---

## P0-3. `LessonDto` dars nomini qaytarmaydi

Batafsil: `backend-notes.md`, 8-band. Qisqasi — `LessonMapper` da
`lessonName` va `isCompleted` uchun mos maydon yo'q, shuning uchun admin
paneldagi "Darslar" jadvalida ikki ustun **doim bo'sh**.

```java
public record LessonDto(String id, String lessonName, LocalDateTime lessonDate,
                        Boolean isComplete, GroupDto group, TeacherDto teacherDto) {}
```

```java
@Mapping(source = "createdAt", target = "lessonDate")
@Mapping(source = "isCompleted", target = "isComplete")
LessonDto toDto(Lesson lesson);
```

---

## P0-4. `EnrollmentDto` da `id` yo'q — guruhdan chiqarib bo'lmaydi

`DELETE /enrollments/{id}` bor, lekin `EnrollmentDto{studentId, groupId, reason}`
enrollment id sini qaytarmaydi. Frontend o'chirish uchun id ni bilmaydi,
shuning uchun tugma umuman qo'yilmagan.

```java
public record EnrollmentDto(String id, String studentId, String studentFullName,
                            String groupId, String reason) {}
```

`studentFullName` ham qo'shilsa, guruh ro'yxatini ko'rsatish uchun har safar
o'quvchilar ro'yxatini alohida yuklab solishtirishga hojat qolmaydi.

Yana: `DELETE /enrollments/{id}` da `reason` **majburiy** `@RequestParam`.
Uni ixtiyoriy qilsangiz yaxshi — sabab har doim ham bo'lavermaydi.

---

## P0-5. ✅ Davomatda "sabab" matni uchun joy yo'q — bajarildi

2026-09-01: `AttendanceStudentCreateDto`/`AttendanceStudentDto` ga `reason`
qo'shildi, `attendanceStudentMap` ham `{ status, reason }` qaytaradi.
Frontend `reason`ni yuborishga o'tkazildi — tafsilot uchun
[`backend-notes.md`](backend-notes.md) dagi 2026-09-01 yozuviga qarang.

---

## P1-0. Javob shakllari bir xil bo'lsin

Bir xil ma'noli endpoint'lar har xil javob qaytaradi — frontendda har biriga
alohida moslashuv yozishga to'g'ri kelyapti.

**`/count` ikki xil:**

| Endpoint | Javob |
| --- | --- |
| `GET /group/count` | `5` (sof son) |
| `GET /attendance/count` | `5` (sof son) |
| `GET /student/count` | `{"count": 5}` |
| `GET /teacher/count` | `{"count": 5}` |
| `GET /lesson/count` | `{"count": 5}` |

Hozir `shared/api` da ikkalasini ham qabul qiladigan moslashuv bor. Bittasini
tanlang — `{"count": N}` yaxshiroq, chunki keyin maydon qo'shsa bo'ladi.

**Sahifalash parametrlari ham har xil:** `GroupController` `@RequestParam page,
size` oladi, qolganlari `Pageable`. Ikkalasi ham `?page=&size=` bilan
ishlagani uchun hozircha muammo yo'q, lekin bittasiga keltirsangiz yaxshi.

**Muhimrog'i — barqaror tartib yo'q.** Hech qaysi ro'yxatda sukut bo'yicha
`Sort` berilmagan. PostgreSQL `ORDER BY` siz qatorlar tartibini
kafolatlamaydi, ya'ni 1-sahifadagi yozuv 2-sahifada yana chiqishi yoki
umuman tushib qolishi mumkin — jadval "sakraydi".

```java
Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
```

## P1-0b. Refresh cookie'dagi `secure(true)` lokalda va telefonda buzadi

```java
ResponseCookie.from("refresh_token", tokenValue)
        .httpOnly(true).secure(true).path("/").sameSite("Lax")
```

`httpOnly`, `path`, `SameSite=Lax` — hammasi to'g'ri, rahmat. Faqat
`secure(true)` doimiy yoqilgan: brauzer bunday cookie'ni **faqat HTTPS**
da saqlaydi.

- `http://localhost` — Chrome va Firefox istisno qiladi, ishlaydi;
- `http://192.168.x.x:5173` (telefonda yoki boshqa kompyuterda sinash) —
  **cookie umuman saqlanmaydi**. Login o'tadi, sahifa yangilansa
  foydalanuvchi chiqib ketadi. Sababi ko'rinmaydi, chunki xato ham bermaydi.

```java
.secure(cookieSecure)   // ${COOKIE_SECURE:false}, productionda true
```

## P1-0c. Deploy sozlamalari (Railway)

`application.yaml` da `server` bloki umuman yo'q. Railway'da ikkitasi shart:

```yaml
server:
  port: ${PORT:8080}       # Railway PORT ni o'zi beradi
  address: ${SERVER_ADDRESS:0.0.0.0}
```

`SERVER_ADDRESS=::` qilib qo'ying: Railway'ning ichki tarmog'i **IPv6**,
Spring esa sukut bo'yicha faqat IPv4 tinglaydi. Busiz frontend xizmati
`backend.railway.internal` ga **umuman yeta olmaydi** — biz `/api` ni
o'sha manzilga uzatamiz.

Yana `spring-boot-starter-actuator` qo'shilsa, Railway healthcheck uchun
`/actuator/health` bo'ladi (`management.endpoints.web.exposure.include=health`).

Va `frontUrl` env'ga chiqsin — hozir `http://localhost:5173` qattiq yozilgan:

```yaml
frontUrl: ${FRONT_URL:http://localhost:5173}
```

---

# B qism — ayrim ekranlar

## P1-1. O'quvchi paneli — uchta endpoint

Ekranlar tayyor, uchalasi ham hozir bo'sh holat ko'rsatib turibdi.
Uchalasida ham `@CurrentUser` ishlatilsa bo'ladi — `AuthController` da
allaqachon shunday qilingan.

### `GET /api/v1/student/me` — ✅ bajarildi

**2026-09-07: qo'shildi** (`StudentController.getMe`). Frontend o'shanga
o'tkazildi, `/student/phone` orqali qidirish olib tashlandi.

**2026-09-07: balans ham qo'shildi.** `StudentDto` endi `balance` va
`status` (`UNPAID`/`PARTIAL`/`PAID`) qaytaradi, lekin buning uchun
`?groupId=…` MAJBURIY — balans `Enrollment` dan olinadi, ya'ni har bir
guruh uchun alohida. Frontend tanlangan guruhni uzatadi.

### `GET /api/v1/attendance/me` (yoki `/attendance/student/{studentId}`)

```java
@GetMapping("/me")
public ResponseEntity<List<AttendanceStudentDto>> myAttendance(
        @CurrentUser User user,
        @RequestParam(required = false) LocalDate from,
        @RequestParam(required = false) LocalDate to) { … }
```

Hozirgi `GET /attendance` **butun markaz** davomatini qaytaradi — uni
o'quvchiga berib bo'lmaydi. Mijoz tomonda filtrlash ham yaramaydi: bu
barcha o'quvchilarning ma'lumotini o'quvchining brauzeriga yuklash degani.

Javobda dars sanasi, guruh nomi va status bo'lsa yetadi.

### `GET /api/v1/group/my`

```java
@GetMapping("/my")
public ResponseEntity<List<GroupDto>> myGroups(@CurrentUser User user) { … }
```

O'quvchi o'z guruhining nomi, o'qituvchisi va jadvalini ko'rishi kerak.
Hozir `GET /group/groupInfo?groupId=` bor, lekin o'quvchi o'z guruhining
id sini qayerdandir topishi kerak — u yo'q.

> **Eslatma:** `/group/groups` nomi chalg'ituvchi. U kirgan
> foydalanuvchining guruhlarini qaytaradi (`authenticateAndGetId()`), ya'ni
> administrator uni chaqirsa **bo'sh ro'yxat** keladi. Shuning uchun admin
> panelida sahifalangan `/group` dan foydalanyapmiz. Nomini
> `/group/my-groups` qilsangiz, chalkashlik kamayadi.

---

## P1-2. `LeadUpdateDto` — `LeadDto` bilan bir xil maydon nomlari kerak

Lidlar bo'limi ulandi: ro'yxat, yaratish, o'chirish, holat o'zgartirish
(`PATCH /leads/{id}/status`). Faqat **tahrirlash ulanmagan**, chunki
`PUT /leads/{id}` kutayotgan `LeadUpdateDto` `LeadDto` dan farqli:

- ism maydoni `name`, `LeadDto`dagi `fullName` emas;
- `preferredCourse` boshqa turda (aniq qaysi ma'lum emas).

So'rov: `LeadUpdateDto` ni `LeadDto` bilan bir xil nomlarga keltiring
(`fullName`, `preferredCourse: String`) — yoki farq ataylab bo'lsa, sababini
ayting, biz shunga moslashamiz. Batafsil: `backend-notes.md`, 12-band.

```java
public record LeadUpdateDto(String fullName, String phone, LocalDateTime callAt,
                            LeadSource source, String preferredCourse) {}
```

## P2-1. O'qituvchi paneli — KPI kartalar

Reference dizaynda guruh tepasida kartalar bor, hozir ular `PendingBackend`
bilan bo'sh turibdi. Bitta endpoint yetadi:

```java
@GetMapping("/group/{groupId}/stats")
public ResponseEntity<GroupStatsDto> stats(@PathVariable String groupId) { … }

public record GroupStatsDto(int active, int newThisMonth, int left,
                            int atRisk, int absentToday) {}
```

"Xavf ostida" ni qanday hisoblashni o'zingiz hal qiling (masalan: oxirgi
N darsdan M tasida yo'q). Formulani ayting — biz uni tooltip'da tushuntiramiz.

## P2-2. Uy vazifasi

Kelishilganidek deploy'dan keyinga qoldirildi. Boshlaganda kerak bo'ladi:
dars bo'yicha vazifa, kim topshirgani va bahosi.

## P2-3. Markaz sozlamalari va super-admin (`Branch`)

`BranchController` **yo'q**, `BranchDto`/`BranchCreateDto`/`BranchUpdateDto`
esa uchalasi ham **bo'sh record** (`public record BranchDto() {}`), holbuki
`Branch` entity'sida maydonlar bor: `organization`, `name`, `address`,
`email`, `phone`, `chargeForMonth`, `googlePlaceId`, `latitude`, `longitude`.

Shu sababdan super-admin paneli placeholder bo'lib qolyapti va
Sozlamalardagi "markaz" bloki o'chirilgan.

Kerak: DTO'lar to'ldirilgan holda + oddiy CRUD
(`GET/POST/PUT/DELETE /api/v1/branch`). Shundan keyin super-admin paneli
boshqa tablar bilan bir xil generik jadvalga tushadi.

> Super-admin organization bilan birga yaratiladigan bo'lgani uchun bu band
> endi P2 emas: super-admin kirgach ko'radigan birinchi ekran — aynan
> filiallar ro'yxati. `BranchService` va `BranchRepository` allaqachon bor,
> faqat DTO'lar bo'sh va controller yo'q.

---

## Bularni so'ramaymiz — allaqachon bor, ulash BIZDA

Skanerlash paytida ma'lum bo'ldiki, quyidagilar backendda tayyor, faqat
frontend ulamagan. Bular bizning ro'yxatimizda:

| Endpoint | Qaysi ekran |
| --- | --- |
| `POST /auth/change-password` | Sozlamalar — parolni o'zgartirish |
| `PUT /user/{id}` (`UserUpdateDto`) | Sozlamalar — profil |
| `GET/POST/PUT/DELETE /invoice` | **To'lovlar bo'limi** — hali umuman yo'q |
| `POST /image/upload`, `PUT /image/main/{id}` | Avatar yuklash |

To'lovlar (`Invoice`) to'liq CRUD bo'lib turibdi — sana oralig'i va status
bo'yicha filtr ham bor. Buni yaqin kunda ulaymiz.

Avatar bo'yicha bitta savol: `POST /image/upload` rasmni saqlaydi, lekin
uni **foydalanuvchiga bog'laydigan** yo'l ko'rinmadi. `PUT /image/main/{id}`
nima qilishini ayting yoki `PUT /user/{id}/avatar` qo'shing.

---

# C qism — Telegram, parol yetkazish va audit

Ovozli javoblarda kelishilgan yo'nalish: SMS qimmat, email esa
foydalanuvchilarda yo'q, shuning uchun **Telegram bot**. Quyida shu
yo'nalishning ishlaydigan shakli.

## C-1. Parol yetkazish — ikki bosqichli taklif

Muammo aniq: bot orqali yuborish uchun odam avval botga `/start` bosishi
kerak, bosmagan odamga bot yozolmaydi.

### Bosqich 1 — hoziroq ishlaydi, hech narsaga bog'liq emas

Yaratish javobida vaqtinchalik parol **bir marta** qaytarilsin, biz uni
modalda ko'rsatamiz:

```java
public record CreatedUserDto(StudentDto student, String temporaryPassword) {}
```

Bu "g'alati variant" emas — GitHub, AWS va boshqalar shunday qiladi. Faqat
uch shart bilan:

- **nusxa olish tugmasi va "bu parol boshqa ko'rsatilmaydi" ogohlantirishi**
  — buni biz qilamiz;
- **birinchi kirishda almashtirish majburiy** — `/auth/me` javobiga yoki
  token claim'iga `mustChangePassword: true`. Biz o'sha odamni boshqa
  ekranga qo'ymaymiz;
- **parol hech qayerga yozilmasin**: logga ham, audit jadvaliga ham,
  Telegram guruhiga ham.

Admin uni o'zi Telegram orqali yuboradi — bu allaqachon ular qilayotgan ish.

### Bosqich 2 — bot tayyor bo'lgach: deep link

`/start` muammosining standart yechimi — **payload'li havola**:

```
https://t.me/<organization_bot>?start=<bir martalik kod>
```

Oqim:

1. Admin o'quvchi qo'shadi → server bir martalik kod yaratadi va shu
   havolani qaytaradi;
2. Biz uni admin ekranida havola **va QR kod** bilan ko'rsatamiz;
3. O'quvchi bosadi → Telegram botni ochadi va `/start <kod>` ni **o'zi
   yuboradi** (bosish shart emas — havolaning o'zi shu);
4. Bot kodni tekshiradi, `chat_id` ni foydalanuvchiga bog'laydi va parolni
   o'sha yerda yuboradi.

Kod bir martalik va muddatli bo'lsin (masalan 72 soat). Bog'langandan keyin
o'sha `chat_id` **keyingi hamma bildirishnomalar** uchun ishlaydi: davomat,
to'lov eslatmasi, parol tiklash. Ya'ni bu ishni bir marta qilib, keyin
hamma joyda foydalanamiz.

```java
POST /student            → { student, temporaryPassword, telegramLinkUrl }
POST /user/{id}/reset-password → { temporaryPassword, telegramLinkUrl }
```

## C-2. Har organization uchun bot — token bu SECRET

Kelishuv: egalar panelida bot token kiritiladi va bot ishga tushadi.
Backend tomondan uchta qat'iy qoida:

**1. Token hech qachon frontendga qaytmasin.** U — parol bilan bir xil
darajadagi maxfiy ma'lumot: qo'lga tushgan token bilan begona odam o'sha
markazning barcha yozishmalarini o'qiy va nomidan yozа oladi.

```java
// GET javobida token YO'Q
public record BotStatusDto(boolean configured, String botUsername,
                           String linkedChatId, LocalDateTime updatedAt) {}
```

Biz ekranda `@markaz_bot · ulangan ✓` va "almashtirish" tugmasini
ko'rsatamiz. Kiritilgan tokenni qayta o'qish imkoni bo'lmaydi — faqat
almashtirish.

**2. Bazada shifrlangan holda saqlansin** (`AES`, kalit env'da), logga
tushmasin.

**3. Saqlashdan oldin tekshirilsin.** `PUT` kelganda server `getMe` ni
chaqirsin: token yaroqsiz bo'lsa darrov xato qaytsin, yaroqli bo'lsa
`botUsername` javobda kelsin — biz uni ko'rsatamiz.

```java
PUT    /branch/{id}/bot   { token }   → BotStatusDto
GET    /branch/{id}/bot               → BotStatusDto   (tokensiz)
DELETE /branch/{id}/bot               → webhook ham o'chirilsin
```

**Webhook va polling.** Har organization uchun alohida token bo'lgani uchun
webhook qulayroq:

```
POST https://<backend>/telegram/webhook/{organizationId}
```

Telegram `setWebhook` da `secret_token` ni qo'llab-quvvatlaydi — u har
so'rovda `X-Telegram-Bot-Api-Secret-Token` sarlavhasida keladi. Shuni
ishlating, aks holda o'sha URL ni topgan istalgan kishi soxta xabar
yuboradi.

## C-3. "Barcha amallar" Telegram guruhiga — muhim cheklovlar

Egalar uchun forum-guruh (topic'lar bilan) yaxshi fikr. Uchta narsa
oldindan hal qilinmasa, u ishlamay qoladi:

**1. Telegram — kanal, haqiqat manbai emas.** Guruh xabarlari o'chiriladi,
qidirib bo'lmaydi, filtr yo'q. Amallar **bazadagi audit jadvalda** saqlansin,
Telegram esa faqat xabar bersin.

Yaxshi xabar: `BaseEntity` da `createdBy`/`updatedBy` bor va
`@EnableJpaAuditing` + `SpringSecurityAuditorAware` allaqachon ulangan.
Ya'ni "kim qildi" ma'lumoti hozirning o'zida yozilyapti — audit jadval
uchun poydevor tayyor.

Bizga panelda ko'rsatish uchun ham kerak:

```java
GET /audit?page=&size=&from=&to=&actorId=&entity=   → Page<AuditEntryDto>
```

**2. Telegram rate limit.** Bitta guruhga taxminan **daqiqasiga 20 xabar**.
"Har bir amal" degani davomat belgilanganda 30 ta xabar degani — ular
jimgina tashlab yuboriladi. Shuning uchun:

- faqat muhim hodisalar (yaratish/o'chirish, to'lov, rol o'zgarishi,
  muvaffaqiyatsiz login urinishlari), yoki
- to'plab, davriy xulosa (masalan 5 daqiqada bir marta).

Topic'ga yuborish — `sendMessage` da `message_thread_id`.

**3. Guruhga shaxsiy ma'lumot tushmasin.** Guruhdagi har bir odam hammasini
ko'radi va Telegram serverlarida qoladi. **Parol hech qachon**; telefon
raqami — kerak bo'lsa oxirgi 4 raqami; ism o'rniga id yetarli bo'lsa, id.

## C-4. Super-admin avtomatik yaratilishi — bitta ochiq savol

Organization yaratilganda super-admin o'zi yaratilishi va uning ismi
`<organization> + 5 tasodifiy katta harf` bo'lishi — tushunarli, ismni keyin
o'zgartirish uchun `PUT /user/{id}` allaqachon bor.

Ochiq qolgan savol: **u nima bilan login qiladi?**

`AuthService` telefon bo'yicha qidiradi (`findByPhoneAndDeletedFalse`), va
`User.phone` — `@Column(unique = true)`. Ya'ni:

- super-admin uchun telefon **shart**. Formadagi markaz telefoni
  ishlatiladimi?
- agar shunday bo'lsa: ikki organization bir xil telefon kiritsa, insert
  yiqiladi (unique constraint) va foydalanuvchi sababini tushunmaydi;
- bir odam bitta markazda administrator, boshqasida super-admin bo'lolmaydi
  — telefon bitta.

Javobingizga qarab ro'yxatdan o'tish formasini yasaymiz. Telefon alohida
so'ralsa, xato xabarini ham oldindan tayyorlaymiz ("bu raqam band").

## C-5. "Make a payment" tugmasi

Payme/Click hozircha yo'q, to'lov Telegram orqali karta raqamiga —
tushunarli va mavjud API bunga to'liq mos keladi: hisob `PENDING` bo'lib
yaratiladi, admin pulni ko'rgach `PUT /invoice/{id}` bilan `PAID` qiladi.
Kim tasdiqlagani `updatedBy` da o'zi yozilib qoladi.

Faqat bitta maydon yetishmaydi — tugma qayerga olib borishi:

```java
// Organization yoki Branch ichida
private String paymentTelegramUrl;   // https://t.me/…
private String paymentNote;          // "Karta: … , izohda ism-familiya"
```

Har markazniki har xil bo'lgani uchun uni kodga yozib bo'lmaydi.


---

# 2026-09-16 — hozirgi holat va kerakli API'lar

Bu bo'lim eskilarini almashtiradi: yuqoridagilar tarix uchun qoldirilgan.

## Frontda nima tayyor

Ekranlarning deyarli hammasi qurilgan va ulangan:

| Ekran | Holat |
| --- | --- |
| Kirish (ikki bosqichli, ko'p markazli) | ✅ |
| Administrator: o'quvchi, o'qituvchi, guruh, dars | ✅ |
| Davomat (+ CSV, + chop etish) | ✅ |
| To'lovlar (hisob, tranzaksiya, + chek) | ✅ |
| Lidlar | ✅ |
| Daraja (group-level) | ✅ |
| Sozlamalar, rasm galereyasi | ✅ |
| Super-admin: tashkilot, filial, analitika | ✅ |
| O'quvchi paneli | ✅ |
| O'qituvchi paneli | ✅ |

To'sib turgan narsa UI emas — quyidagi to'rtta endpoint.

## 1. 🔴 Yaratilgan o'quvchi va o'qituvchi TIZIMGA KIRA OLMAYDI

Eng shoshilinch. `POST /student` va `POST /teacher` `UserOrganization`
yaratmaydi:

```java
public StudentDto create(StudentCreateDto createDto) {
    validator.validate(createDto);
    Student entity = mapper.toEntity(createDto);
    return mapper.toDto(repository.save(entity));   // a'zolik YO'Q
}
```

A'zolikni faqat `UserService.createUser` yaratadi. Login esa a'zolik
bo'lmasa `ORGANIZATION_NOT_FOUND` tashlaydi — ya'ni administrator
qo'shgan har bir o'quvchi kira olmaydi.

Ustiga-ustak `UserCreateDto` da parol maydoni yo'q va `StudentService`
`generatePassword` ni chaqirmaydi, ya'ni `User.password` **`null`**
bo'lib qoladi.

Kerak: `POST /student` va `POST /teacher` ham `createUser` yo'lidan
o'tsin — parol generatsiya qilinsin, a'zolik yaratilsin, va javobda
`UserCreatedResponseDto` dagidek **generatsiya qilingan parol
qaytarilsin**. Frontda uni administratorga ko'rsatamiz.

## 2. O'qituvchi paneli — KPI kartalar

Ko'rinish tayyor (`KpiRow.tsx`), qiymat o'rnida "—" turibdi. Guruh
bo'yicha yettita son kerak:

`active`, `new`, `lost`, `potentialFail`, `absent`, `redList`, `blackList`

Taklif: `GET /group/{groupId}/stats` → shu yettita maydonli obyekt.

## 3. Uy vazifasi

`LessonStrip` dagi to'rtinchi katak kutyapti. Dars bo'yicha: berilgan
va bajargan o'quvchilar soni. `LessonDto` ga ikkita son qo'shilsa ham
yetarli.

## 4. Parolni tiklash

Hozir front tomonda "Parolni unutdim" ekrani YO'Q, chunki endpoint yo'q.
Ikkita alohida narsa kerak:

- **Administrator tiklashi:** `POST /user/{id}/reset-password` → yangi
  parolni javobda qaytarsin (1-banddagi bilan bir xil usul).
- **O'zi tiklashi:** hozircha shart emas — o'quvchi administratorga
  murojaat qiladi. Bot tayyor bo'lganda qaytamiz.

## 5. Mayda, lekin har ekranda sezilади

`GET /auth/me` javobiga kirilgan markazning `id` va `name` i qo'shilsa.

Hozir markaz nomini bilish uchun tokendagi `organizationId` ni o'qib,
`GET /organization/{id}` ga alohida so'rov yuborish kerak. U chekda,
davomat jurnalida va sarlavhada kerak bo'ladi — ya'ni har safar
ortiqcha so'rov. `/auth/me` da kelsa bitta so'rov qisqaradi.


---

## Obuna (subscription) — front boshlandi

Dasturchi paneli yozildi: tariflar (qo'shish, tahrirlash, o'chirish) va
obunalar (ro'yxat, qidiruv, faollashtirish, bekor qilish).
`DEVELOPER` roli endi bo'sh ekran emas, shu panelga tushadi.

Ikkita narsa kerak.

### S-1. 🟠 Yo'l `v1` siz qolgan

```java
@RequestMapping("/api/plans")           // PlanController
@RequestMapping("/api/subscriptions")   // SubscriptionController
@RequestMapping("/api/v1/developer")    // DeveloperController — to'g'ri
```

Qolgan yigirmata kontroller `/api/v1/…` da. `apiFetch` hamma so'rovga
`/api/v1` ni qo'shadi, ya'ni ikkitagina yo'l uchun istisno yozish kerak
bo'ladi — va o'sha istisno keyin unutiladi.

Front `/api/v1/plans` va `/api/v1/subscriptions` deb yozildi. `v1`
qo'shsangiz o'zi ishlab ketadi.

### S-2. 🔴 Tarif va obunani HAR KIM o'zgartira oladi

Ikkala kontrollerda ham `@PreAuthorize` yo'q va ular `WHITE_LIST` da
emas — ya'ni tokeni bor har kim kira oladi. Amalda:

- markazning o'z administratori `POST /subscriptions` bilan o'ziga
  bepul `PRO` obuna yozib qo'ya oladi,
- `DELETE /plans/{id}` bilan narxlarni o'chirib tashlashi mumkin.

Bu — pul bilan bog'liq yagona joy. Ikkalasiga ham `DEVELOPER` sharti
qo'yilishi kerak.

### Savol

Obuna tugaganda nima bo'ladi? Hozir `EXPIRED` holati bor, lekin uni
kim va qachon qo'yadi — rejali ish (scheduler) bormi, yoki tekshiruv
har so'rovda bo'ladimi? Frontda buni ko'rsatishimiz kerak: markaz
`GRACE` ga tushganda administrator ogohlantirish ko'rishi kerakmi?


---

## KPI ta'riflari — kelishildi (2026-09-16)

`GET /api/v1/group/{groupId}/stats` javobidagi yettita son. Ilgari
nomlargina bor edi, endi ma'nosi ham aniq.

### Bugun qilsa bo'ladigan beshtasi

| Maydon | Ta'rifi |
| --- | --- |
| `active` | Guruhdagi o'chirilmagan `Enrollment` soni |
| `new` | `Enrollment.createdAt` joriy oy ichida bo'lganlari |
| `lost` | Joriy oyda o'chirilgan (`leavingReason` qo'yilgan) yozuvlar |
| `absent` | Guruhning **eng oxirgi** darsida `ABSENT` bo'lganlar. `EXCUSED` sanalmaydi — u sababli |
| `potentialFail` | Oxirgi 10 darsdan **KETMA-KET** 3 tasini qoldirganlar. Ketma-ket — shart: tarqoq uchta qoldirish tashvish emas, uchtasi surunkasiga esa ketish alomati |

### Ikkitasi yangi imkoniyatga bog'liq

**`redList` — uy vazifasi.** Qarzga bog'liq EMAS. O'quvchi 2-3 marta uy
vazifasini bajarmasa shu ro'yxatga tushadi. Ya'ni bu son uy vazifasi
imkoniyati qurilmaguncha hisoblanmaydi (`LessonStrip` dagi to'rtinchi
katak ham o'shani kutyapti — bitta ish ikkalasini yopadi).

**`blackList` — intizom.** Qarzga bog'liq EMAS. Qoida buzgan, janjal
qilgan o'quvchi bloklanadi. `Student` o'chirilmaydi, statusi
`blocked` bo'ladi.

## O'qituvchiga moliya ko'rsatilmaydi — qaror

`redList`/`blackList` ataylab pulga bog'lanmadi. O'qituvchining
ekranida qarz ham, summa ham chiqmaydi: to'lov undirish ma'muriyatning
ishi, o'qituvchi o'quvchiga bilimiga qarab munosabatda bo'lishi kerak.

Hozirgi o'qituvchi ekranida moliyaviy ma'lumot umuman yo'q —
tekshirildi, o'zgartirish talab qilinmaydi.

## Qo'ng'iroq eslatmasi brauzer yopiq bo'lganda — Web Push (2026-11-29)

Front endi eslatma vaqtida ovoz chaladi va boshqa tabda bo'lsa brauzer
bildirishnomasini ko'rsatadi (`features/leads/lib/reminderSignals.ts`).
Lekin bu faqat sayt brauzerda OCHIQ turganda ishlaydi. Brauzer yopiq
bo'lsa ham xabar kelishi uchun backend kerak:

- `POST /push/subscribe` — brauzerning `PushSubscription` (endpoint, kalitlar)
  ni foydalanuvchiga bog'lab saqlash; `DELETE` — chiqishda o'chirish.
- `callAt` kelganda (scheduler) shu foydalanuvchining obunalariga VAPID
  bilan push yuborish: `{ title, body, leadId }`.
- VAPID ochiq kaliti frontga config sifatida (maxfiy kalit faqat serverda).

Frontdagi qism (service worker'da `push` hodisasi) PWA bilan birga qo'shiladi.

## Guruh boshlanish darajasi — `GroupCreateDto.levelId` (2026-12-28)

**Ekran:** admin → Guruhlar → "Yangi guruh". Formada endi "Boshlanish
darajasi" tanlagichi bor (variantlar — `GET /group-level/names`).

**Frontend yuboradi:** `POST /group` tanasida `levelId: string | null`
(tanlanmasa `null`). Backend hozir bu maydonni bilmaydi — Jackson noma'lum
maydonni e'tiborsiz qoldiradi, ya'ni hozircha hech narsa buzilmaydi.

**Kerak:** `GroupCreateDto` ga `String levelId`, guruh shu darajadan
boshlansin. **Nega:** guruh har doim birinchi darajadan boshlanmaydi
(masalan, boshqa markazdan o'tib kelgan guruh). Hozir guruh yaratishda
"Kurs darajasi topilmadi" xatosi chiqyapti — u ham shu bilan bog'liq bo'lishi
mumkin (tekshirilmagan).
