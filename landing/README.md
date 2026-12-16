# A.L.I.A — landing (alia.uz)

O'quv markazlari uchun CRM'ning ochiq sahifasi. Next.js 16, Tailwind 4,
lucide-react. Statik eksport (`output: 'export'` → `out/`): ildizdagi
`Dockerfile` uni ilova bilan bitta Caddy serveriga qo'yadi. Shuning uchun
server talab qiladigan Next imkoniyatlari (API route, SSR, rasm
optimallashtirish) ishlatilmaydi.

Bu papka monorepoga `git subtree` bilan olib kelingan
(`Diyor-Khasanov-dev/learning-center-landing`); endi ish shu yerda davom etadi.

## Sahifalar va tillar

Sayt ko'p sahifali — har bo'lim qidiruvda o'z URL'i bilan chiqishi uchun.
Til URL'dan: `/...` — o'zbekcha, `/ru/...` — ruscha. Har til o'z root
layout'iga ega (`app/(uz)/layout.tsx`, `app/(ru)/layout.tsx`), shuning uchun
`<html lang>` HTML'ning o'zida to'g'ri. Ingliz tilining URL'i yo'q (ilgari
til faqat localStorage'da edi va Google faqat o'zbekchani ko'rardi).

| Sahifa | uz | ru |
| --- | --- | --- |
| Bosh | `/` | `/ru` |
| Imkoniyatlar | `/imkoniyatlar` | `/ru/vozmozhnosti` |
| Davomat | `/davomat-dasturi` | `/ru/uchet-poseshchaemosti` |
| To'lovlar | `/tolov-nazorati` | `/ru/kontrol-oplat` |
| Lidlar CRM | `/lidlar-crm` | `/ru/crm-dlya-uchebnogo-centra` |
| Guruhlar | `/guruhlar-jadval` | `/ru/raspisanie-grupp` |
| Narxlar | `/narxlar` | `/ru/ceny` |
| Savollar | `/savollar` | `/ru/voprosy` |
| Jamoa | `/jamoa` | `/ru/komanda` |
| Bog'lanish | `/boglanish` | `/ru/kontakty` |

- Manzillar ro'yxati — **faqat** `lib/routes.ts`. Menyu, footer, til
  almashtirgich, canonical/hreflang va `sitemap.xml` shundan o'qiydi.
  Yangi sahifa: `lib/routes.ts` + `data/pages/meta.ts` (title/description)
  + ikkala `app/(uz)`, `app/(ru)/ru` papkasida `page.tsx`.
- Metadata va JSON-LD — `lib/seo.ts` (`buildPageMetadata`, `Organization`,
  `SoftwareApplication`, `FAQPage`, `BreadcrumbList`). Kanonik domen —
  `lib/site.ts` (`www.alia.uz`; `NEXT_PUBLIC_APP_URL` bilan almashtiriladi).
- Muammo sahifalari matni — `data/pages/problems.{uz,ru}.ts`. FAQ sahifasi
  alohida matn yozmaydi: umumiy savollar + muammo sahifalari savollarini yig'adi.
- Bosh sahifadagi `#features`, `#tour`, `#team`, `#pricing`, `#faq`,
  `#contact` id'lari saqlangan — eski havolalar ishlaydi.
- Sahifalar server komponent; client faqat kerak joyda (menyu, demo tugmasi
  `DemoButton`, narx kalkulyatori, forma). Hero matni animatsiyasiz — LCP.
- Shrift — `app/fonts.ts` (`next/font/local`, fontsource fayllari).
  Jamoa rasmlari — `public/team/*.webp` (eksportda rasm optimallashtirilmaydi).

## Buyruqlar

```bash
cd landing
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

CI (`.github/workflows/ci.yml`, `landing` job) `lint` va `build` ni ishga tushiradi.

## Qoidalar

- **Faqat ilovada haqiqatan bor imkoniyat yoziladi.** Soxta statistika,
  mijoz fikri, "jonli" ko'rsatkichlar yo'q. Narxlar (`lib/pricing.ts`) —
  faqat productiondagi tariflar bilan bir xil; tarif o'zgarsa shu fayl ham. Yangi bo'lim qo'shishdan
  oldin ilovada borligini tekshiring.
- Matnlar — `data/translations.ts` (bo'limlar), `data/pages/` (sahifalar), uz / ru.
- `AGENTS.md` dagi ogohlantirish: Next.js 16 API'lari eski versiyalardan farq
  qiladi, kod yozishdan oldin `node_modules/next/dist/docs/` ga qarang.
- Demo so'rov formasi (`DemoModal`) va bog'lanish sahifasidagi forma
  (`ContactForm`: Demo / Hamkorlik / Savol tablari) ALIA'ning o'z ochiq lid formasiga yuboradi (`lib/leadApi.ts`,
  `POST /api/v1/public/lead-forms/{kalit}`, manba `WEBSITE`). Formada yo'q
  maydonlar (markaz, sig'im, qulay vaqt, tashkilot, savol matni) lid izohiga
  yoziladi (`lib/leadNotes.ts`).
  Lidlar sahifasida havola yangilansa — `ALIA_LEAD_FORM_KEY` ham
  yangilanadi (`../docs/lead-form.md`).
