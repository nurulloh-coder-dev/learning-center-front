// Lid izohi matnlari. Ochiq lid formasida faqat ism va telefon bor — qolgan
// ma'lumot (markaz, sig'im, savol) izohga yoziladi va administrator uni
// Lidlar doskasidagi kartada o'qiydi. Kalitlar o'zbekcha (ALIA jamoasi
// uchun), qiymatlar foydalanuvchi tanlagan tilda.

interface DemoNoteInput {
  centerName: string
  studentsLabel?: string
  preferredTime?: string
}

export function demoNote({ centerName, studentsLabel, preferredTime }: DemoNoteInput): string {
  return [
    'Demo so‘rovi (sayt)',
    `Markaz: ${centerName.trim()}`,
    studentsLabel && `O‘quvchilar soni: ${studentsLabel}`,
    preferredTime && `Qulay vaqt: ${preferredTime}`,
  ]
    .filter(Boolean)
    .join('; ')
}

export function partnershipNote(organization: string, message: string): string {
  return [`Hamkorlik (sayt)`, organization.trim() && `Tashkilot: ${organization.trim()}`, message.trim()]
    .filter(Boolean)
    .join('; ')
}

export function questionNote(message: string): string {
  return `Savol (sayt): ${message.trim()}`
}
