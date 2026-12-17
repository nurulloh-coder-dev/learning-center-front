interface SectionHeadingProps {
  heading: string
  subheading?: string
  align?: 'center' | 'left'
}

export function SectionHeading({ heading, subheading, align = 'center' }: SectionHeadingProps) {
  return (
    <div className={`mb-10 max-w-3xl space-y-3 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <h2 className='text-3xl font-black leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-4xl'>{heading}</h2>
      {subheading && <p className='text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg'>{subheading}</p>}
    </div>
  )
}
