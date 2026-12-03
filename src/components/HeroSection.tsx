import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Building2, Car, Compass, MapPin, Plane } from 'lucide-react'
import { BUSINESS_INFO } from '../config/business'
import { HERO_MEDIA } from '../config/media'

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void
}

const HERO_FEATURES = [
  { label: 'Taxi Services', icon: Car, target: 'book-ride' },
  { label: 'Tour Packages', icon: Compass, target: 'packages' },
  { label: 'Flight & Hotel Bookings', icon: Plane, target: 'travel-desk' },
]

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-navy text-white"
    >
      {/* Background visual with controlled dark scrim for AA+ text legibility */}
      <div className="absolute inset-0">
        <img
          src={HERO_MEDIA.main}
          alt="Touring vehicle cruising along a lamp-lit boulevard in Ayodhya against traditional sandstone temple architecture at golden hour"
          className="h-full w-full object-cover object-[68%_center] sm:object-center"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/82 to-[#0F172A]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-transparent to-[#0F172A]/45"
        />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-between px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="my-auto max-w-2xl py-4">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-light/35 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-gold-light uppercase backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-saffron" aria-hidden="true" />
            <span>AYODHYA&apos;S TRAVEL &amp; TAXI SERVICE</span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Explore Ayodhya.
            <br />
            <span className="text-gold-light">Travel with Comfort.</span>
          </motion.h1>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 border-l-2 border-saffron pl-3 text-sm font-semibold tracking-[0.16em] text-amber-200 uppercase sm:text-base">
              {BUSINESS_INFO.brandPhrase}
            </span>
            <span className="hidden text-slate-400 sm:inline" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              Ayodhya Dham Station Road, Uttar Pradesh
            </span>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            From local taxi services and spiritual journeys to outstation travel,
            flight tickets and hotel bookings, Ayodhya Cabs makes planning your
            journey simple.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#book-ride"
              onClick={(e) => {
                e.preventDefault()
                onNavigateSection('book-ride')
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-saffron px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-saffron/25 transition-all duration-200 hover:bg-saffron-hover"
            >
              <span>Book Your Ride</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault()
                onNavigateSection('services')
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-gold-light hover:bg-white/20"
            >
              <span>Explore Our Services</span>
            </a>
          </motion.div>
        </div>

        {/* Compact feature row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3 lg:max-w-3xl"
        >
          {HERO_FEATURES.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigateSection(item.target)}
                className="group flex items-center gap-3 rounded-lg border border-white/15 bg-navy/70 px-4 py-3 text-left backdrop-blur-md transition-all duration-200 hover:border-gold-light/60 hover:bg-navy/90"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-saffron/20 text-gold-light transition-colors group-hover:bg-saffron group-hover:text-white">
                  {item.label.includes('Flight') ? (
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
                <span className="text-sm font-semibold text-slate-100">
                  {item.label}
                </span>
              </button>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
