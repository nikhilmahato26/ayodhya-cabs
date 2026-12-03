interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  id?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  id,
}: SectionHeadingProps) {
  const isCentered = align === 'center'
  const isLight = tone === 'light'

  return (
    <div className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase ${
          isCentered ? 'justify-center' : ''
        } ${isLight ? 'text-gold-light' : 'text-saffron'}`}
      >
        <span
          aria-hidden="true"
          className={`h-[1.5px] w-6 ${isLight ? 'bg-gold-light' : 'bg-saffron'}`}
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        id={id}
        className={`mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] ${
          isLight ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isLight ? 'text-slate-300' : 'text-muted-ink'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
