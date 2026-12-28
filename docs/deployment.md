# Deploy

Frontend statik (`dist/` — HTML + JS + CSS), backend alohida Spring Boot
ilovasi. Tanlangan yo'l: **ikkalasi ham Railway'da**, keyinroq daromadga
chiqqach VPS'ga ko'chirish.

## Avval: nega frontend `/api` ni o'zi uzatadi

Auth shunday ishlaydi: access token React state'da, uzoq muddatli kirish esa
**httpOnly refresh cookie** orqali (`credentials: 'include'`). Cookie'lar
domenga bog'liq, va aynan shu joyda ko'p loyiha qoqiladi:

- Frontend `frontend-xyz.up.railway.app`, backend `backend-abc.up.railway.app`
  bo'lsa — brauzer buni **cross-site** deb hisoblaydi. Cookie
  `SameSite=None; Secure` bo'lishi shart, va Safari (ITP) hamda Brave uni
  baribir bloklaydi. Foydalanuvchi har safar qaytadan login qiladi, sababi
  esa konsolda ko'rinmaydi.
- Frontend `/api` ni o'zi uzatsa — brauzer uchun hammasi **bitta origin**.
  Cookie oddiy `SameSite=Lax` bo'lib qolaveradi, CORS esa umuman kerak emas.

Shuning uchun bu repoda `Dockerfile` + `Caddyfile` bor: frontend xizmati
statik fayllarni beradi va `/api/*` ni backendga uzatadi. Yon foydasi —
backendga umuman ochiq domen kerak emas, u faqat ichki tarmoqda qoladi.

```
brauzer ──HTTPS──> [ Caddy: dist/ + /api proxy ] ──ichki tarmoq──> [ Spring ] ──> [ Postgres ]
                          (ochiq domen)                            (yopiq)         (yopiq)
```

## Railway — qadamma-qadam

Repoda hamma narsa tayyor: `Dockerfile`, `Caddyfile`, `railway.json`.
Railway'dagi bosishlarni siz qilasiz (menda sizning hisobingizga kirish yo'q).

### 0. Tayyorgarlik

Bu branch push qilingan bo'lsin. Railway `railway.json` ni ko'radi va
`Dockerfile` bilan build qiladi — Nixpacks'ni o'zi o'chiradi.

### 1. Backend xizmati (avval shu)

1. Railway → **New Project** (yoki mavjud loyihaga **+ New**).
2. **GitHub Repo** → Java repoingizni tanlang.
3. Xizmat nomini **`backend`** qo'ying (Settings → Service Name).
   Bu nom ichki manzilga aylanadi: `backend.railway.internal`.
4. **Ochiq domen BERMANG** (Generate Domain bosmang). Backend faqat
   frontend orqali kirilishi kerak.
5. Variables:
   ```
   JAVA_TOOL_OPTIONS = -XX:MaxRAMPercentage=75
   ```
6. Spring tomonida (`application.properties`):
   ```properties
   server.address=::
   server.port=8080
   server.forward-headers-strategy=framework
   ```
   `server.address=::` **shart** — Railway ichki tarmog'i IPv6, Spring esa
   sukut bo'yicha faqat IPv4 tinglaydi va proxy unga yeta olmaydi.

### 2. Postgres

1. Loyiha ichida **+ New → Database → PostgreSQL**.
2. `backend` xizmatining Variables bo'limida `DATABASE_URL` ni ulang
   (Railway "Variable Reference" taklif qiladi).

### 3. Frontend xizmati

1. **+ New → GitHub Repo** → `learning-center-front`.
2. Xizmat nomi: **`frontend`**.
3. Variables:
   ```
   BACKEND_URL = http://backend.railway.internal:8080
   ```
   `PORT` ni Railway o'zi beradi — qo'lda qo'shmang.
4. **Settings → Networking → Generate Domain**.

### 4. Tekshirish

Ochilgan domenda:

| Tekshiruv | Kutilgan natija |
| --- | --- |
| Bosh sahifa | Kirish sahifasi chiqadi |
| `/attendance` ni to'g'ridan-to'g'ri ochish | 404 EMAS (SPA fallback) |
| Login → sahifani yangilash | Qayta login so'ralmaydi |
| DevTools → Network → `refresh-token` | `200`, `Set-Cookie` bor |

Login'dan keyin yangilashda qayta login so'ralsa — muammo cookie'da:
backend `SameSite` va `Secure` ni qanday qo'yayotganini tekshiring.

### Nimasi noto'g'ri ketishi mumkin

| Belgi | Sabab |
| --- | --- |
| `/api` da 502 | `BACKEND_URL` xato, yoki Spring `server.address=::` qo'yilmagan |
| Sahifa yangilanganda 404 | SPA fallback ishlamayapti — `Caddyfile` o'rniga boshqa builder ishlatilgan |
| Har yangilashda login | Cookie cross-site bo'lib qolgan — backendga ochiq domen berilgan va frontend to'g'ridan-to'g'ri unga murojaat qilyapti |
| Konteyner qayta-qayta o'chadi | JVM xotiraga sig'mayapti — `MaxRAMPercentage` yoki tarifni ko'taring |

## Railway xizmatlari tuzilishi

Bitta loyiha (project) ichida uchta xizmat:

| Xizmat | Manba | Ochiq domen |
| --- | --- | --- |
| `frontend` | shu repo (Dockerfile o'zi topiladi) | **Ha** |
| `backend` | Java repo | Yo'q — kerak emas |
| `postgres` | Railway plagini | Yo'q |

### Bitta domen: landing + ilova bitta xizmatda

`alia.uz` da hammasi **bitta `frontend` xizmati**: `Dockerfile` landing'ni
(Next.js, statik eksport) ham, ilovani ham yig'adi, `Caddyfile` esa yo'lga
qarab ajratadi:

| Yo'l | Nima |
| --- | --- |
| `/`, landing sahifalari | landing (`/srv/site`) |
| `/login`, `/admin`, `/teacher`, `/student`, `/super-admin`, `/developer`, `/attendance`, `/payments`, `/group-levels`, `/courses`, `/leads`, `/settings`, `/f/<kalit>` | ilova (`/srv/app`) |
| `/api/*` | backend |

Ikkinchi (landing) xizmat **ochilmaydi**. Ilovaga yangi yo'l qo'shilsa —
`Caddyfile` dagi `@app` ro'yxatiga ham qo'shiladi, aks holda sahifa
yangilanganda landing'ning 404 sahifasi chiqadi.

Landing sahifalari (`/imkoniyatlar`, `/davomat-dasturi`, `/uz-cyrl/...`, `/ru/...`, `/en/...` va h.k.,
ro'yxati `landing/lib/routes.ts`) Caddy'da alohida yozilmaydi: `@app` ga
tushmagan hamma narsa landing'ga ketadi va `try_files {path}.html` ularni
topadi. Shuning uchun landing manzili ilova yo'li bilan **boshlanmasligi**
kerak (`/payments-…` emas, `/tolov-nazorati`).

### O'rnatiladigan ilova (PWA)

Manifest bitta — ilovaniki (`public/app.webmanifest`, `start_url: /login`,
`display: standalone`). Landing ham shunga ishora qiladi, ya'ni `alia.uz`
dan "O'rnatish" bosilsa ham panel o'rnatiladi va brauzer panelisiz ochiladi.
Manifest, `sw.js` va `app-icon-*.png` `@app` ro'yxatida turadi.

`public/sw.js` ataylab hech narsani keshlamaydi (`fetch` tinglovchisi yo'q):
u faqat Android'dagi bildirishnoma va bildirishnoma bosilganda oynani ochish
uchun. Shuning uchun yangi deploy darhol ko'rinadi, "yangilash" so'rovi kerak
emas. Kesh qo'shilsa — avval yangilanish oqimini o'ylash kerak.

Railway'da qilinadigan yagona ish: `frontend` → **Settings → Networking →
Custom Domain** → `alia.uz`. Railway ko'rsatgan DNS yozuvini registratorda
qo'ying; asosiy domenga CNAME qo'yib bo'lmasa — DNS'ni Cloudflare'ga
o'tkazish kerak bo'ladi.

### 1. Frontend xizmati

Repoga ulang — Railway ildizdagi `Dockerfile` ni o'zi ko'radi. Keyin
**Variables** bo'limiga bittagina o'zgaruvchi qo'shiladi:

```
BACKEND_URL = http://backend.railway.internal:8080
```

`backend` — backend xizmatining nomi (Railway'dagi qanday nomlagan
bo'lsangiz, shu). `PORT` ni Railway o'zi beradi, `Caddyfile` uni o'qiydi.

Keyin **Settings → Networking → Generate Domain**.

### 2. Backend xizmati

Ichki tarmoq (`*.railway.internal`) **IPv6 orqali** ishlaydi. Spring Boot
sukut bo'yicha faqat IPv4 tinglaydi, ya'ni proxy unga yeta olmaydi.
`application.properties` ga:

```properties
server.address=::
server.port=8080

# Railway HTTPS'ni o'zi tugatadi. Bu sozlamasiz Spring so'rovni "http" deb
# biladi va `Secure` cookie'ni qo'ymaydi yoki noto'g'ri redirect yasaydi.
server.forward-headers-strategy=framework
```

Cookie sozlamalari (proxy ishlatilgani uchun `Lax` yetarli):

```properties
server.servlet.session.cookie.same-site=lax
server.servlet.session.cookie.secure=true
server.servlet.session.cookie.http-only=true
```

Backendga ochiq domen **berilmasin** — u faqat frontend orqali kirilishi
kerak. CORS sozlash ham shart emas.

### 3. Postgres

Railway plaginini qo'shing va `DATABASE_URL` ni backend xizmatiga ulang.
Zaxira nusxa: `pg_dump` ni rejaga qo'ying — Railway'ning avtomatik backup'iga
tayanib qolmang.

### Tekshirish

Deploy'dan keyin:

1. Frontend domenini oching — login sahifasi chiqishi kerak.
2. `/attendance` ni to'g'ridan-to'g'ri oching — 404 bo'lmasin (SPA fallback).
3. Login qiling, keyin sahifani **yangilang** — qayta login so'ralmasin.
   So'ralsa, muammo cookie'da: backend `Set-Cookie` ni qanday
   qo'yayotganini tekshiring.
4. DevTools → Network → `refresh-token` so'rovi `200` qaytarsin.

### Narx haqida

Uchta xizmat ishlaydi, lekin Caddy juda kichik (~10-20 MB xotira) —
asosiy sarf JVM va Postgres'da. Java'ning bepul tariflarda og'irligi
haqida quyida.

## VPS'ga ko'chish (keyinroq)

Xuddi shu `Caddyfile` VPS'da ham ishlaydi — `docker-compose.yml` yozasiz,
xolos:

```yaml
services:
  caddy:
    build: .                    # shu repo
    environment:
      BACKEND_URL: http://spring:8080
      PORT: "80"
    ports: ["80:80", "443:443"]
  spring:
    image: ...
  postgres:
    image: postgres:17
    volumes: ["pgdata:/var/lib/postgresql/data"]
```

Domen ulaganingizda Caddyfile'dagi `:{$PORT}` o'rniga domen nomini yozsangiz,
Caddy HTTPS sertifikatini **o'zi oladi va yangilaydi** (`auto_https off`
qatorini olib tashlang). Boshqa hech narsa o'zgarmaydi — arxitektura o'sha.

Server: **Hetzner CX22** (~€4/oy, 2 vCPU / 4 GB) yoki **DigitalOcean** ($6/oy).
Frankfurt/Nürnberg → Toshkent kechikishi qoniqarli.

## Java haqida ochiq gap

Ko'p joyda uchraydigan "Render/Railway bepul tarifi yetarli" maslahati
**Node.js** uchun yozilgan. Java uchun farqlar sezilarli:

- **Xotira.** Bo'sh Node ilovasi ~50 MB, Spring Boot + JVM ~300–500 MB.
  512 MB — chegarada ishlash demak.
- **Sovuq start.** Harakatsizlikdan keyin uxlaydigan tariflarda Node bir
  necha soniyada, Spring Boot esa 30–60 soniyada uyg'onadi.

Railway uxlatmaydi, shuning uchun Java uchun Render'ning bepul tarifidan
qulayroq. Kichik konteynerda JVM'ni cheklang, aks holda u o'ldiriladi:

```
JAVA_TOOL_OPTIONS=-XX:MaxRAMPercentage=75
```

> Tariflar shartlari tez-tez o'zgaradi — yakuniy qaror oldidan platformaning
> joriy narx sahifasini tekshiring.

## Muqobil: statik hosting (Netlify / Cloudflare Pages)

Frontendni Railway'dan tashqarida saqlash kerak bo'lsa, `netlify.toml`
tayyor: SPA fallback yozilgan, `/api` proxysi esa izohda turibdi (backend
manzili qo'shilishi kerak). Mantiq bir xil — proxy orqali bitta origin.

Bunda `Dockerfile`/`Caddyfile` ishlatilmaydi.

## Muqobil: backend statik fayllarni o'zi bersin

Eng kam harakatli variant — `dist/` ni Spring Boot'ning
`src/main/resources/static/` ichiga qo'yish. Bitta xizmat, bitta origin,
CORS yo'q.

Kamchiligi: frontend va backend **birga** deploy bo'ladi (kichik matn
o'zgarishi uchun ham backend qayta yig'iladi) va SPA fallback uchun
Spring'da alohida controller kerak. Ikki repo alohida rivojlanayotgani
uchun bu yerda tanlanmadi.

## Hozircha qilinmagan

- CI yo'q. Sozlanganda ishga tushadigan buyruq:
  `npm run typecheck && npm run lint && npm test && npm run build`
- `Dockerfile` bu muhitda build qilib sinalmagan (Docker demoni yo'q).
  `Caddyfile` esa haqiqiy `dist/` ustida ishga tushirib tekshirilgan:
  SPA fallback, kesh sarlavhalari, `/api` proxysi va cookie'ning ikki
  tomonga o'tishi.
