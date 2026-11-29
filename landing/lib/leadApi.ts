/**
 * ALIA'ning o'z markazining ochiq lid formasi kaliti.
 *
 * Maxfiy emas: aynan shu kalit bilan havola (https://www.alia.uz/f/…)
 * hammaga ochiq turadi. Landingdagi demo va savol arizalari shu orqali
 * ALIA'ning Lidlar doskasiga "Sayt" manbasi bilan tushadi. Havola
 * "Havolani yangilash" bilan almashtirilsa — shu qiymat ham yangilanadi,
 * aks holda arizalar 404 bilan qaytadi.
 */
export const ALIA_LEAD_FORM_KEY = 'F9x_LCKF_e_xcOK2AB3Lk_Q7cPos6ncdp307vllWN8Q'

/** Ilova bilan bitta domen: `/api` ni Caddy backendga uzatadi (CORS kerak emas). */
const ENDPOINT = `/api/v1/public/lead-forms/${ALIA_LEAD_FORM_KEY}`

export type LeadSubmitErrorKind = 'phone' | 'server'

export class LeadSubmitError extends Error {
  constructor(readonly kind: LeadSubmitErrorKind) {
    super(kind)
  }
}

/**
 * Telefonni backend kutgan "+998XXXXXXXXX" ko'rinishiga keltiradi.
 * "90 123 45 67", "+998 (90) 123-45-67", "998901234567" — hammasi bir xil.
 * O'zbekiston raqami bo'lmasa `null`: backend uni baribir rad etardi.
 */
export function normalizeUzPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 9) return `+998${digits}`
  if (digits.length === 12 && digits.startsWith('998')) return `+${digits}`
  return null
}

interface LeadInput {
  fullName: string
  phone: string
  /** Formada maydoni yo'q qo'shimcha ma'lumot — lid kartasidagi izohga tushadi. */
  note: string
}

/** Arizani yuboradi. Xato bo'lsa `LeadSubmitError` — UI uni tarjima qilingan matnga aylantiradi. */
export async function submitLead({ fullName, phone, note }: LeadInput): Promise<void> {
  const normalizedPhone = normalizeUzPhone(phone)
  if (!normalizedPhone) throw new LeadSubmitError('phone')

  let response: Response
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: fullName.trim(), phone: normalizedPhone, source: 'WEBSITE', note }),
    })
  } catch {
    throw new LeadSubmitError('server')
  }
  if (!response.ok) throw new LeadSubmitError('server')
}
