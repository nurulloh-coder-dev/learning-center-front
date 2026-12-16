import '../globals.css'
import { SiteDocument } from '@/components/layout/SiteDocument'
import { siteMetadata, siteViewport } from '@/lib/layoutMetadata'

export const metadata = siteMetadata
export const viewport = siteViewport

export default function UzLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale='uz'>{children}</SiteDocument>
}
