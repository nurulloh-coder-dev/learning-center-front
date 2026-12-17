import Image from 'next/image'
import { TRANSLATIONS } from '@/data/translations'
import { PAGE_UI } from '@/data/pages/ui'
import type { Locale } from '@/lib/i18n'
import { pagePath } from '@/lib/routes'
import { SectionHeading } from './SectionHeading'
import { SeeAllLink } from './SeeAllLink'

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

/** Bosh sahifadagi qisqa jamoa ko'rinishi; to'liq kartalar — jamoa sahifasida. */
export function TeamPreview({ locale }: { locale: Locale }) {
  const ui = PAGE_UI[locale]
  const members = TRANSLATIONS[locale].team.members

  return (
    <section id='team' className='scroll-mt-20 bg-white py-20 dark:bg-black'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <SectionHeading heading={ui.teamPreviewHeading} subheading={ui.teamPreviewSubheading} />
        <ul className='grid grid-cols-2 gap-6 lg:grid-cols-4'>
          {members.map((member) => (
            <li key={member.id} className='flex flex-col items-center text-center'>
              <div className='relative h-24 w-24 overflow-hidden rounded-full border border-neutral-200 bg-gradient-to-br from-blue-600 to-indigo-700 dark:border-neutral-800'>
                {member.image ? (
                  <Image src={member.image} alt={member.name} fill sizes='96px' className='object-cover object-top' />
                ) : (
                  <span className='flex h-full w-full items-center justify-center text-2xl font-black text-white/90' aria-hidden='true'>
                    {initials(member.name)}
                  </span>
                )}
              </div>
              <p className='mt-3 text-sm font-bold text-neutral-900 dark:text-white'>{member.name}</p>
              <p className='mt-0.5 text-xs text-neutral-500 dark:text-neutral-400'>{member.role}</p>
            </li>
          ))}
        </ul>
        <div className='mt-8 text-center'>
          <SeeAllLink href={pagePath('team', locale)} label={ui.meetTeam} />
        </div>
      </div>
    </section>
  )
}
