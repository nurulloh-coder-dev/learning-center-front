/**
 * O'zbek lotin → kirill. Kirill sahifalarning matni lotin matndan shu yerda
 * yasaladi: haqiqat manbai bitta (lotin), ikki nusxa bir-biridan uzoqlashib
 * ketmaydi. Qoida yetmagan so'zlar — `EXCEPTIONS` da (qo'lda tekshirilgan).
 */

const APOSTROPHES = "'‘’ʻʼ`"
const APOSTROPHE_RE = /['‘’ʻʼ`]/

/** Lotincha qoladigan so'zlar: brendlar, mahsulot va fayl nomlari. */
const KEEP_LATIN = new Set(
  [
    'alia', 'instagram', 'telegram', 'facebook', 'excel', 'click', 'payme', 'google', 'whatsapp', 'direct',
    'cambridge', 'education', 'hub', 'start', 'standard', 'pro', 'premium', 'xlsx', 'csv', 'web',
  ],
)

/** Qoida bilan noto'g'ri chiqadigan so'zlar (kichik harfda; bosh harf o'zi tiklanadi). */
const EXCEPTIONS: Record<string, string> = {
  oktabr: 'октябрь',
  dashboard: 'дашборд',
  dashboardda: 'дашбордда',
  crm: 'CRM',
  khasanov: 'хасанов',
  // "bio" + "'si" — "o'" (ў) emas.
  "bio'si": 'биоси',
  "bio'siga": 'биосига',
  // Ruschadan o'zlashgan so'zlar kirillda asl yozilishida: "ts" → "ц", "ь".
  innovatsiyalarni: 'инновацияларни',
  filtrlash: 'фильтрлаш',
  kalkulyator: 'калькулятор',
}

const MULTI: [string, string][] = [
  ["o'", 'ў'],
  ["g'", 'ғ'],
  ['sh', 'ш'],
  ['ch', 'ч'],
  ['yo', 'ё'],
  ['yu', 'ю'],
  ['ya', 'я'],
  ['ye', 'е'],
]

const SINGLE: Record<string, string> = {
  a: 'а', b: 'б', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н',
  o: 'о', p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', x: 'х', y: 'й', z: 'з', c: 'ц', w: 'в',
}

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u', "o'"])

function normalizeApostrophes(word: string): string {
  let result = ''
  for (const char of word) result += APOSTROPHES.includes(char) ? "'" : char
  return result
}

function transliterateLower(word: string): string {
  let result = ''
  let previous = ''
  let index = 0
  while (index < word.length) {
    // "yo'q" → "йўқ": "y" + "o'", "yo" (ё) emas.
    if (word[index] === 'y' && word.slice(index + 1, index + 3) === "o'") {
      result += 'й'
      previous = 'y'
      index += 1
      continue
    }
    const pair = MULTI.find(([latin]) => word.startsWith(latin, index))
    if (pair) {
      result += pair[1]
      previous = pair[0] === "o'" ? "o'" : pair[0][pair[0].length - 1]
      index += pair[0].length
      continue
    }
    const char = word[index]
    if (char === "'") {
      // Tutuq belgisi: "ta'lim" → "таълим", "ma'lumot" → "маълумот".
      result += 'ъ'
    } else if (char === 'e' && (index === 0 || VOWELS.has(previous))) {
      // So'z boshida va unlidan keyin "e" → "э": "eslatma" → "эслатма".
      result += 'э'
    } else {
      result += SINGLE[char] ?? char
    }
    previous = char
    index += 1
  }
  return result
}

function applyCase(source: string, converted: string): string {
  if (source.length > 1 && source === source.toUpperCase()) return converted.toUpperCase()
  if (source[0] === source[0].toUpperCase()) return converted[0].toUpperCase() + converted.slice(1)
  return converted
}

function transliterateWord(word: string): string {
  const lower = normalizeApostrophes(word.toLowerCase())
  // Qisqartmalar (CRM, SMS, IELTS, HTTPS) va jurnaldagi «S» belgisi lotincha qoladi.
  if (/^[A-Z]{2,}$/.test(word) || word === 'S') return word
  if (KEEP_LATIN.has(lower)) return word
  if (lower in EXCEPTIONS) return applyCase(word, EXCEPTIONS[lower])

  // "ALIA'da", "Excel'ga", "Instagram'dan": nom lotincha, qo'shimcha kirillcha.
  const split = word.search(APOSTROPHE_RE)
  if (split > 0) {
    const stem = word.slice(0, split)
    if (/^[A-Z]{2,}$/.test(stem) || KEEP_LATIN.has(stem.toLowerCase())) {
      return `${stem}’${transliterateLower(normalizeApostrophes(word.slice(split + 1)).toLowerCase())}`
    }
  }
  return applyCase(word, transliterateLower(lower))
}

// So'z: harflar va ichidagi tutuq belgilari ("o'quv", "ta'lim"). "A.L.I.A" — alohida.
const WORD_RE = /A\.L\.I\.A|[A-Za-z]+(?:['‘’ʻʼ`][A-Za-z]+)*['‘’ʻʼ`]?/g

export function toCyrillic(text: string): string {
  return text.replace(WORD_RE, (word) => {
    if (word === 'A.L.I.A') return word
    // So'z oxiridagi apostrof — "o'" yoki "g'" bo'lmasa, qo'shtirnoq.
    const trailing = /['‘’ʻʼ`]$/.test(word) && !/[oOgG]['‘’ʻʼ`]$/.test(word)
    const core = trailing ? word.slice(0, -1) : word
    return transliterateWord(core) + (trailing ? word.slice(-1) : '')
  })
}

/** Tarjima qilinmaydigan maydonlar: kalitlar, havolalar, ism-sharif ostidagi inglizcha rol. */
const SKIP_KEYS = new Set(['id', 'value', 'role', 'image', 'github', 'linkedin', 'portfolio', 'color', 'icon', 'href'])

/** Havola va domen ("/team/...", "https://…", "alia.uz/app") o'girilmaydi. */
function isAddress(value: string): boolean {
  return value.startsWith('/') || value.startsWith('http') || /^[a-z0-9-]+\.[a-z]{2,}(\/\S*)?$/i.test(value)
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype
}

/**
 * Tarjima obyektining kirill nusxasi. Satrlar o'giriladi, satr qaytaradigan
 * funksiyalar o'raladi; komponentlar (ikonka) va `SKIP_KEYS` tegilmaydi.
 */
export function cyrillicDeep<T>(value: T): T {
  return convert(value) as T
}

function convert(value: unknown, key?: string): unknown {
  if (key !== undefined && SKIP_KEYS.has(key)) return value
  if (typeof value === 'string') return isAddress(value) ? value : toCyrillic(value)
  if (Array.isArray(value)) return value.map((item) => convert(item))
  if (typeof value === 'function') {
    return (...args: unknown[]) => {
      const result: unknown = (value as (...input: unknown[]) => unknown)(...args)
      return typeof result === 'string' ? toCyrillic(result) : result
    }
  }
  if (isPlainObject(value)) {
    const result: Record<string, unknown> = {}
    for (const [entryKey, entryValue] of Object.entries(value)) result[entryKey] = convert(entryValue, entryKey)
    return result
  }
  return value
}
