# DESIGN.md — o‘qituvchi sahifasi (`/teacher`)

Asos: shadcn/ui `dashboard-01`, ERP dashboard surati, ranglar — ALIA logotipidan.
Ilgarigi "kompas" uslubi va **"kartasiz" qarori shu sahifada bekor qilingan**: bir
xil kulrang qatorlarda ko'z to'xtaydigan joy yo'q edi. Karkas va umumiy
komponentlar hamma sahifada shu uslubda ([docs/styling.md](../../../docs/styling.md)).

## Tuzilma (yuqoridan pastga)

1. **Menyu** — to'q navy, faol band bir tusli ko'k. Kompyuterda yig'iladi, `lg` dan torida drawer.
2. **4 ta ko'rsatkich** — barcha guruhlar bo'yicha. O'sish foizi yo'q: backend bermaydi.
3. **Guruh tanlash**, guruh nomi va asosiy amal ("Darsni boshlash").
4. **2/3 + 1/3:** davomat dinamikasi | e'tibor kerak; o'quvchilar | bugungi darslar.
   Telefonda bitta ustun, "Bugungi darslar" birinchi.

## Qoidalar

Oraliq, shrift va karta — faqat `shared/ui/themeClasses.ts` dan:

- Oraliqlar 4 / 8 / 16 / 24 px. Shriftlar 12 / 14 / 16 / 24 px (Geist).
- Urg'u bitta — `brand`. Yashil/sariq/qizil faqat holat uchun, bezak uchun emas.
- Ranglar — `index.css` dagi tokenlar; komponentda hex yo'q.
- Matn kontrasti ikkala temada ham kamida 4.5:1.

## Nima YO'Q

- Moviydan binafshaga gradient, yorug' nur (glow), shisha effekti.
- Grafikda uzuq chiziqli to'r va ikkinchi rang; foiz matni bo'yalmaydi — rang chiziqda.
- `A · B · C` nuqtali ajratgich, bosh harfli mayda yorliqlar.
- Bezak animatsiyasi: sahifa kuniga o'nlab marta ochiladi. Faqat drawer sirg'alib chiqadi.
- Soxta raqam: qiymat kelmasa "—", ma'lumot yetmasa sababi yozilgan bo'sh holat.
