import { savedLocaleRedirectScript } from '@/lib/localePreference'

/** Faqat `/` da: saqlangan til bo'lsa o'sha tildagi bosh sahifaga o'tadi. */
export function SavedLocaleRedirect() {
  return <script dangerouslySetInnerHTML={{ __html: savedLocaleRedirectScript() }} />
}
