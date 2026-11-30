# DESIGN.md — o‘qituvchi sahifasi (kompas uslubi)

Manba fayllar: `app/components/dashboard/{styles.ts, DashboardClient, Sidebar, Navbar, StatsGrid, OverviewPanels, Views}.tsx`, `app/globals.css`.

### Layout
- Sahifa: `max-w` 1600px, markazda. Grid `lg:` → sidebar **280px** + kontent `1fr`.
- Sidebar: ichki padding 24px (yon) / 28px (tepa-past), o'ng chegarada border. Logo 32px + nom 18px/600. Menyu bandlari orasida 8px.
- Header: sticky, pastda border. Padding: 16/12px → `sm` 28/16px → `lg` 40/16px.
- Main padding: 16px → `sm` 28px → `lg` 40px.
- Bo'limlar orasidagi masofa 32px (`mt-8`/`mb-8`). Grid ichidagi oraliq 20px.
- Telefon (<1024px): sidebar yashirin (burger), header ostida gorizontal "pill" menyu.

### Zichlik
- **Kartochka:** radius 16px. Ichki padding: 20px (KPI), 24px (panel).
- **Jadval:** matn 14px.
  - `th`: 12px uppercase, tracking-wide, 500, padding 12×8px.
  - `td`: padding 12×12px, qator balandligi ≈ 44px. Avatarli qatorda padding 12×6px (32px avatar + 12px = 44px).
  - Sana ustunlari uppercase emas ("3 avg" o'qilishi uchun).
  - Qatorlar orasida chiziq yo'q, faqat hover foni. Kengligi `min-w` 640px, `overflow-x-auto`.
- **Button:** radius 8px, matn 14px, balandligi ≈ 36px.
  - secondary: padding 14×8px, 500;
  - primary: padding 16×8px, 600.
- **Input:** padding 12×8px, matn 14px, radius 8px, balandligi ≈ 38px.
- **Menyu bandi:** padding 14×10px, radius 12px, matn 14px/500.
- **Progress bar:** 10px, radius to'liq.

### Tipografiya (Geist)
| Element | O'lcham, qalinlik, rang |
| --- | --- |
| Header eyebrow | 12px uppercase, tracking-wide, slate-500 |
| Sahifa sarlavhasi | 18px → `sm` 24px, 600, tracking-tight, slate-900 |
| Hero sarlavha | 24px → `sm` 30px, 600 |
| Bo'lim sarlavhasi (h2) | 18px, 600, slate-900. Kontent undan 20px pastda |
| KPI label | 14px, slate-500 |
| KPI qiymati | 24px, 700, tracking-tight, slate-900 |
| KPI izohi | 12px, slate-500 |
| KPI trend | 14px, 600, emerald-600 |
| Oddiy matn | 14px, slate-600/700 |
| Izoh | 12–14px, slate-500 (dark: slate-400) |

### Ierarxiya (bizda — kartasiz)
Boshqa ekranlar ham shu uslubga o'tkazilmoqda: umumiy `Panel`, `StatCard`,
`EmptyState` va jadval klasslari kartasiz (`docs/styling.md`).

Kompasdagi kartalar olib tashlandi (foydalanuvchi qarori: "kartalar kerak emas,
oddiy bo'lsin"). Bo'limlar faqat bo'sh joy va ingichka chiziq bilan ajraladi:
1. Salom qatori, guruh tanlash ("pill"; guruh bitta bo'lsa chiqmaydi), chiziq.
2. Guruh nomi + bir qator kulrang ma'lumot (daraja · vaqt · xona · oy · darslar), o'ngda ikki tugma.
3. O'quvchilar jadvali — atrofida ramka yo'q, qatorlar orasida chiziq.
4. Pastda bitta matn qatori: barcha guruhlar bo'yicha ko'rsatkichlar.
5. Chap menyu ostida "Bugungi darslar" — ramkasiz ro'yxat.

"Sokin" qilingan narsalar: label va izohlar slate-500, kichik o'lcham; borderlar yupqa va yarim shaffof; chiziqlar o'rniga hover fon.

### Ranglar
| Qatlam | Light | Dark |
| --- | --- | --- |
| Fon | slate-50 `#f8fafc` + ikkita radial tint (sky 12%, indigo 12%) | slate-950 `#020617` |
| Kartochka | white/90 | slate-900/85 |
| Kartochka border | slate-200 `#e2e8f0` | slate-800/80 |
| Sidebar va header | white/70–80, blur | slate-900/70, slate-950/70 |
| Matn | slate-900 `#0f172a`, ikkilamchi slate-600 `#475569`, so'nik slate-500 `#64748b` | slate-100, slate-300, slate-400 |
| Aksent | sky-400 `#38bdf8` → indigo-500 `#6366f1` (gradient); fokus sky-500 `#0ea5e9` | xuddi shunday |
| Holat | yaxshi emerald-600 `#059669`, yomon red-600 `#dc2626` | — |
| Secondary button | border slate-300, fon oq, matn slate-700 | border slate-700, fon slate-900, matn slate-200 |

### Nima YO'Q
- **Diqqat:** kompasda gradient bor, lekin faqat 4 joyda: primary tugma, faol menyu bandi, avatar va progress to'ldirilishi (+ hero kartadagi yengil tint). Boshqa joyda gradient yo'q.
- Yo'q narsalar:
  - emoji va "▶" kabi belgilar tugmada;
  - binafsha yoki rangli to'liq fonli tugmalar;
  - UI matnida `font-mono`;
  - kartochka ichida kartochka;
  - katta soya (faqat hover'da yengil sky soya);
  - jadval qatorlari orasidagi chiziqlar;
  - uppercase (faqat eyebrow va `th` da).

---


### Loyiha tokenlariga moslash (10-qoida: komponentda hex yo'q)
| Kompas | Bizning token |
| --- | --- |
| slate-900 matn | `text-fg` |
| slate-500/600 ikkilamchi matn | `text-fg-muted` |
| slate-400 so'nik | `text-fg-faint` |
| white/90 kartochka | `bg-surface-card` |
| slate-200 border | `border-border-base` |
| slate-50 hover | `bg-surface-hover` |
| sky-400 → indigo-500 gradient | `from-brand to-brand-2` |
| emerald-600 / red-600 | `text-success-fg` / `text-danger-fg` |
| hero tugmasi slate-900 | `bg-fg text-fg-inverted` |

Klasslar bitta joyda: `ui/kompasClasses.ts`. Sahifa faqat shu klasslardan yig'iladi.
