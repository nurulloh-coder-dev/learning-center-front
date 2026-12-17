# A.L.I.A — landing (alia.uz)

O'quv markazlari uchun CRM'ning ochiq sahifasi. Next.js 16, Tailwind 4,
lucide-react. Statik eksport (`output: 'export'` → `out/`): ildizdagi
`Dockerfile` uni ilova bilan bitta Caddy serveriga qo'yadi. Shuning uchun
server talab qiladigan Next imkoniyatlari (API route, SSR, rasm
optimallashtirish) ishlatilmaydi.

Bu papka monorepoga `git subtree` bilan olib kelingan
(`Diyor-Khasanov-dev/learning-center-landing`); endi ish shu yerda davom etadi.

## Sahifalar va tillar

Sayt ko'p sahifali va 4 tilda — har bo'lim qidiruvda o'z URL'i bilan chiqadi.
Til URL'dan: `/...` — o'zbek lotin, `/uz-cyrl/...` — o'zbek kirill,
`/ru/...`, `/en/...`. Har til o'z root layout'iga ega (`app/(uz)`,
`app/(uz-cyrl)`, `app/(ru)`, `app/(en)`), shuning uchun `<html lang>`
(`uz-Latn`, `uz-Cyrl`, `ru`, `en`) HTML'ning o'zida to'g'ri.

| Sahifa | uz (lotin) | uz-cyrl | ru | en |
| --- | --- | --- | --- | --- |
| Bosh | `/` | `/uz-cyrl` | `/ru` | `/en` |
| Imkoniyatlar | `/imkoniyatlar` | `/uz-cyrl/imkoniyatlar` | `/ru/vozmozhnosti` | `/en/features` |
| Davomat | `/davomat-dasturi` | `/uz-cyrl/davomat-dasturi` | `/ru/uchet-poseshchaemosti` | `/en/attendance-software` |
| To'lovlar | `/tolov-nazorati` | `/uz-cyrl/tolov-nazorati` | `/ru/kontrol-oplat` | `/en/payment-tracking` |
| Lidlar CRM | `/lidlar-crm` | `/uz-cyrl/lidlar-crm` | `/ru/crm-dlya-uchebnogo-centra` | `/en/crm-for-learning-centers` |
| Guruhlar | `/guruhlar-jadval` | `/uz-cyrl/guruhlar-jadval` | `/ru/raspisanie-grupp` | `/en/class-schedule` |
| Narxlar | `/narxlar` | `/uz-cyrl/narxlar` | `/ru/ceny` | `/en/pricing` |
| Savollar | `/savollar` | `/uz-cyrl/savollar` | `/ru/voprosy` | `/en/faq` |
| Jamoa | `/jamoa` | `/uz-cyrl/jamoa` | `/ru/komanda` | `/en/team` |
| Bog'lanish | `/boglanish` | `/uz-cyrl/boglanish` | `/ru/kontakty` | `/en/contact` |

- Manzillar ro'yxati — **faqat** `lib/routes.ts`. Menyu, footer, til
  almashtirgich, canonical/hreflang va `sitemap.xml` shundan o'qiydi.
  Yangi sahifa: `lib/routes.ts` + `data/pages/meta.ts` (title/description)
  + to'rtala `app/(…)` papkasida `page.tsx`.
- **O'zbek kirill matni yozilmaydi** — lotin matndan `lib/cyrillic.ts`
  yasaydi (`cyrillicDeep`). Lotin matn o'zgarsa kirill o'zi yangilanadi.
  Qoida xato beradigan so'z (`oktabr` → `октябрь`, ruscha o'zlashmalar) —
  shu fayldagi `EXCEPTIONS` ga. Brend va fayl nomlari lotincha qoladi.
- Geist'da `қ`, `ғ`, `ҳ` yo'q — kirill sahifa tizim shriftida (`globals.css`,
  `html:lang(uz-Cyrl)`), aks holda so'z ichida harflar aralashadi.
- Til almashtirgich (O'z / Ўз / Ру / En) shu sahifaning boshqa tildagi
  juftiga havola. Tanlov `localStorage` (`alia-lang`) ga yoziladi; keyin
  `/` ochilsa — saqlangan tilning bosh sahifasiga o'tadi (`lib/localePreference.ts`).
  Birinchi tashrifda, botlarda va boshqa sahifalarda yo'naltirish yo'q.
- Metadata va JSON-LD — `lib/seo.ts` (`buildPageMetadata`, `Organization`,
  `SoftwareApplication`, `FAQPage`, `BreadcrumbList`). hreflang: `uz-Latn`,
  `uz-Cyrl`, `ru`, `en`, `x-default`. Kanonik domen — `lib/site.ts`
  (`www.alia.uz`; `NEXT_PUBLIC_APP_URL` bilan almashtiriladi).
- Muammo sahifalari matni — `data/pages/problems.{uz,ru,en}.ts`. FAQ sahifasi
  alohida matn yozmaydi: umumiy savollar + muammo sahifalari savollarini yig'adi.
- Bosh sahifadagi `#features`, `#tour`, `#team`, `#pricing`, `#faq`,
  `#contact` id'lari saqlangan — eski havolalar ishlaydi.
- Sahifalar server komponent; client faqat kerak joyda (menyu, demo tugmasi
  `DemoButton`, narx kalkulyatori, forma). Hero matni animatsiyasiz — LCP.
- `public/llms.txt` — AI agentlar uchun sahifalar ro'yxati (llmstxt.org). Sahifa qo'shilsa yoki manzili o'zgarsa — shu yerda ham.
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
- Matnlar — `data/translations.ts` (bo'limlar), `data/pages/` (sahifalar): uz, ru, en qo'lda; uz-cyrl — uz'dan.
- `AGENTS.md` dagi ogohlantirish: Next.js 16 API'lari eski versiyalardan farq
  qiladi, kod yozishdan oldin `node_modules/next/dist/docs/` ga qarang.
- Demo so'rov formasi (`DemoModal`) va bog'lanish sahifasidagi forma
  (`ContactForm`: Demo / Hamkorlik / Savol tablari) ALIA'ning o'z ochiq lid formasiga yuboradi (`lib/leadApi.ts`,
  `POST /api/v1/public/lead-forms/{kalit}`, manba `WEBSITE`). Formada yo'q
  maydonlar (markaz, sig'im, qulay vaqt, tashkilot, savol matni) lid izohiga
  yoziladi (`lib/leadNotes.ts`).
  Lidlar sahifasida havola yangilansa — `ALIA_LEAD_FORM_KEY` ham
  yangilanadi (`../docs/lead-form.md`).
