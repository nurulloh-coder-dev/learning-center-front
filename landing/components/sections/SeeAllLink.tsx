import { ArrowRight } from 'lucide-react'

export function SeeAllLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className='group inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300'
    >
      {label}
      <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' aria-hidden='true' />
    </a>
  )
}
