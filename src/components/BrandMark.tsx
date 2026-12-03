import { BUSINESS_INFO } from '../config/business'
import { BRAND_MEDIA } from '../config/media'

interface BrandMarkProps {
  variant?: 'dark' | 'light'
  className?: string
}

export function BrandMark({ variant = 'dark', className = '' }: BrandMarkProps) {
  const isLight = variant === 'light'

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${className}`}>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-sm sm:h-11 sm:w-11 ${
          isLight ? 'ring-1 ring-white/25' : 'border border-stone/90'
        }`}
      >
        <img
          src={BRAND_MEDIA.logo}
          alt={`${BUSINESS_INFO.fullTitle} logo`}
          className="h-full w-full object-contain"
        />
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-heading text-sm font-extrabold tracking-[0.04em] uppercase sm:text-lg sm:tracking-[0.06em] ${
            isLight ? 'text-white' : 'text-navy'
          }`}
        >
          Ayodhya Cabs
        </span>
        <span
          className={`mt-1 truncate text-[8.5px] font-semibold tracking-[0.07em] uppercase sm:text-[11px] sm:tracking-[0.2em] ${
            isLight ? 'text-gold-light' : 'text-saffron'
          }`}
        >
          Sardar Ji Gaadi Waale
        </span>
      </span>
    </span>
  )
}
