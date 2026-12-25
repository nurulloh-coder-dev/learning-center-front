# Stillar: Tailwind 4 va tema

## Sozlama qayerda

`tailwind.config.js` **yo'q** — Tailwind 4 da sozlama CSS ichida:
[`src/styles/index.css`](../src/styles/index.css).

Vite plagini (`@tailwindcss/vite`) `vite.config.ts` ga ulangan, PostCSS
konfiguratsiyasi kerak emas.

## Ranglar qanday ishlaydi

Uch qavat:

1. `:root` — light rejim qiymatlari (`--surface: #faf6ee`)
2. `.dark` — dark rejim qiymatlari (`--surface: #16171b`)
3. `@theme inline` — CSS o'zgaruvchisini Tailwind utility'siga ulaydi
   (`--color-surface: var(--surface)` → `bg-surface`, `text-surface`, …)

`inline` so'zi muhim: utility qiymatni nusxalab olmaydi, o'zgaruvchiga
**havola** qiladi. Shuning uchun `<html>` ga `dark` klassi qo'shilishi bilan
butun sahifa qayta bo'yaladi — JS ishtirokisiz.

### Yangi rang qo'shish

```css
:root  { --info: #2f6fb0; }
.dark  { --info: #7fb2e0; }

@theme inline {
  --color-info: var(--info);
}
```

Shundan keyin `bg-info`, `text-info`, `border-info` o'zi ishlaydi.

**Komponentda hex kod yozmang.** Agar kerakli semantik rang yo'q bo'lsa,
uni yuqoridagidek qo'shing.

## Palitra (2026-10, ikkinchi yangilanish)

Nurulloh ikki namuna tanladi: **light — "ERP" uslubi**, **dark — "PulseBoard"**.


**Asos — shadcn/ui + ALIA logotipi (2026-12).** Komponentlar shadcn/ui uslubida,
Radix va Tailwind 4 ustida, `shared/ui/` da; shadcn CLI ishlatilmaydi, tashqi UI
kutubxonasi (MUI va h.k.) yo'q. Oldingi "kartasiz" va gradientli "kompas" uslubi bekor.

- **Palitra logotipdan:** urg'u bitta — `brand` (light `#0060f0`, dark `#4d94ff`),
  bir tusli. Gradient yo'q. Kulranglar va dark fon ham logotip navy'si tusida.
- **Oraliq, shrift, karta** — `shared/ui/themeClasses.ts` dan (`space`, `text`,
  `cardClasses`). Oraliqlar 4/8/16/24 px, shriftlar 12/14/16/24 px.
- **Bo'lim — karta:** `Panel` yoki `Card`. Karta ichiga karta qo'yilmaydi; oyna
  ichidagi raqam uchun `StatCard compact`. Jadval karta ichida turadi, uning
  yopishqoq ustuni foni — `bg-surface-card`.
- **Ro'yxat kartasining tepasi** — `PanelToolbar` (sarlavha, qidiruv, tugmalar);
  sahifa tepasidagi raqamlar — `StatCard` qatori. **Grafik** — `shared/ui/Chart.tsx`
  dan to'g'ridan-to'g'ri import qilinadi (recharts og'ir, `index.ts` da yo'q).
- **`cn`** ziddiyatli klasslardan oxirgisini qoldiradi (`tailwind-merge`):
  `className` komponent klassini almashtira oladi.
- **Asosiy tugma** — `primary`; ikkinchi darajali rangli — `purple` (chegarali ko'k).
- **`Select`** — shadcn `native-select`: ko'rinishi bizniki, ro'yxat brauzerniki
  (telefonda tizim tanlagichi). `className` o'ramga tushadi.
- **`Modal`** — Radix `Dialog`: fokus oyna ichida qoladi. **Menyu** — Radix
  `Sheet` (telefon), yig'iladigan ustun (kompyuter, holati eslab qolinadi).
- **Holat ranglari** (`success`, `danger`, `warning`) faqat holat uchun.
- **Progress chiziqlari** — `<progress>` + `[&::-webkit-progress-value]:bg-…`:
  eni ma'lumotga bog'liq, lekin inline `style` kerak emas.
- **Qidiruv** — `SearchInput`; **odamlar** — `Avatar colorful`.
- **Tepa panel** (`AppShell`) — sahifa tugmalari kompyuterda o'ngda, telefonda
  pastki tasmada (bir marta chiziladi, joyi `order` bilan o'zgaradi).
- **Kanban ustunlari** (lidlar) — neytral fon, holat rangi faqat nuqtada.
- **Shrift — Geist** (`@fontsource-variable/geist`, loyiha ichidan yuklanadi).
  `font-mono` tokeni ham shunga ulangan; monospace kerak bo'lsa, avval kelishing.
- **Ochiladigan narsalar soyasi** — `shadow-[var(--shadow-pop)]` (doim qora).
  Soyaga `--fg` ishlatilmaydi: dark'da u oq "nur" bo'lib chiqardi.
- **Ikonkalar** — `lucide-react`, faqat `shared/ui/icons.tsx` orqali: yangisini
  o'sha faylga qo'shing.
- **Matn kontrasti** ikkala temada ham kamida 4.5:1.

## Dark rejim

`prefers-color-scheme` emas, `<html class="dark">` ishlatiladi — foydalanuvchi
tizim sozlamasidan qat'i nazar temani tanlay olishi kerak.

Boshqaruv: [`src/app/providers/ThemeProvider.tsx`](../src/app/providers/ThemeProvider.tsx).
Tanlov `localStorage` dagi `clc-theme` kalitida. Saqlangan tanlov bo'lmasa
tizim sozlamasi olinadi.

Almashtirgich — `<ThemeToggle />`, har bir ekranning sarlavhasida bor.

### Dark rejimni tekshirish

Har bir yangi ekran uchun:

1. `npm run dev`, tepadagi oy/quyosh tugmasini bosing.
2. Matn fonga singib ketmaganini tekshiring (ayniqsa `text-fg-faint`).
3. To'q fonda to'yingan ranglar "yonib" ketadi — shuning uchun `.dark` da
   ochroq variantlar berilgan (`--accent`, `--success`, `--danger`).

## Nomlash

Semantik nom ishlating, rang nomini emas: `bg-surface-card`, `text-fg-muted`,
`border-border-base`. `bg-yellow-400` kabi qattiq ranglar dark rejimda
buziladi.

| Token guruhi                         | Nima uchun                          |
| ------------------------------------ | ----------------------------------- |
| `surface`, `surface-card`, `surface-muted`, `surface-hover` | fonlar |
| `fg`, `fg-muted`, `fg-faint`, `fg-inverted` | matn         |
| `border-base`, `border-strong`       | chegaralar                          |
| `brand`, `accent`, `success`, `danger`, `warning`, `purple` | urg'u va holat |
| `*-soft`                             | shu rangning och foni (nishon uchun)|
| `*-fg`                               | shu soft fon ustidagi matn rangi    |

## Inline `style` ishlatilmaydi

Ilgari har sahifada 100+ qatorli `const s = { … }` obyekti bor edi. Ular
Tailwind klasslariga ko'chirildi: dark rejim, `:hover`, media so'rovlar va
kod takrorlanishi shu bilan yechildi.

## Butun ekranli oyna — faqat portal orqali

`Panel` va sozlamalar kartalarida `backdrop-blur` (`backdrop-filter`) bor.
Bu xususiyat ichidagi `fixed` elementni butun ekranga emas, **kartaning
o'ziga** bog'laydi: `fixed inset-0` yozilgan oyna karta o'lchamida qoladi,
tepasi yuqori panel ostida qirqiladi, keyingi kartalar esa uning ustiga
chiqadi (2026-09-30: 1280×900 ekranda rasm oynasi 670×315 bo'lib chiqqan).

Shuning uchun:

- oyna kerak bo'lsa — `shared/ui/Modal` (u `document.body` ga portal qiladi);
- `Modal` to'g'ri kelmasa (masalan rasmni kattalashtirish) —
  `createPortal(..., document.body)` bilan o'zingiz chiqaring;
- `fixed` elementni to'g'ridan-to'g'ri kartaning ichiga yozmang.

## Logotip

Logotip `public/app-logo.png` (ilova) va `landing/public/logo.png` (landing) — bir xil rasm, shaffof fon, light/dark ikkalasida ko‘rinadi. Ikonkalar: ilova `app-favicon.png`, `app-apple-touch-icon.png`; landing `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`. Ilova fayllari `Caddyfile` `@app` ro‘yxatida.
