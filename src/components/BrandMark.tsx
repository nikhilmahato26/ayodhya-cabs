interface BrandMarkProps {
  variant?: 'dark' | 'light'
  className?: string
}

export function BrandMark({ variant = 'dark', className = '' }: BrandMarkProps) {
  const isLight = variant === 'light'

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors sm:h-10 sm:w-10 ${
          isLight
            ? 'border-gold-light/40 bg-white/10 text-gold-light'
            : 'border-gold/30 bg-navy text-gold-light'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          <path
            d="M8 30V18.5C8 12.149 13.373 7 20 7C26.627 7 32 12.149 32 18.5V30"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M13.5 30V19.5C13.5 15.91 16.41 13 20 13C23.59 13 26.5 15.91 26.5 19.5V30"
            stroke="#FAF7F2"
            strokeOpacity="0.85"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6 31.5H34"
            stroke="#EA580C"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M16.5 31.5C17.6 26.8 18.7 24.2 20 22.5C21.3 24.2 22.4 26.8 23.5 31.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="10.2" r="1.4" fill="#EA580C" />
        </svg>
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-heading text-[15px] font-extrabold tracking-[0.05em] uppercase sm:text-lg sm:tracking-[0.06em] ${
            isLight ? 'text-white' : 'text-navy'
          }`}
        >
          Ayodhya Cabs
        </span>
        <span
          className={`mt-1 truncate text-[9px] font-semibold tracking-[0.13em] uppercase sm:text-[11px] sm:tracking-[0.2em] ${
            isLight ? 'text-gold-light' : 'text-saffron'
          }`}
        >
          Sardar Ji Gaadi Waale
        </span>
      </span>
    </span>
  )
}
