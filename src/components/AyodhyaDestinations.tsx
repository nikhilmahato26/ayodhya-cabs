import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { AYODHYA_DESTINATIONS } from '../config/business'
import { DESTINATION_MEDIA, HERO_MEDIA } from '../config/media'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { Reveal } from './MotionSection'
import { SectionHeading } from './SectionHeading'

interface AyodhyaDestinationsProps {
  onNavigateSection: (sectionId: string) => void
}

export function AyodhyaDestinations({
  onNavigateSection,
}: AyodhyaDestinationsProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="border-t border-stone/80 bg-sand/45 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="destinations-heading"
          eyebrow="Sacred Ayodhya"
          title="Discover Ayodhya and Beyond"
          description="Explore sacred temples, historic shrines, and tranquil riverfront ghats across Ayodhya Dham with direct taxi enquiries for your visit."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AYODHYA_DESTINATIONS.map((dest, index) => (
            <motion.article
              key={dest.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone bg-white shadow-sm transition-all duration-200 hover:border-saffron/45 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
                <img
                  src={DESTINATION_MEDIA[dest.imageKey]}
                  alt={dest.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/65 via-navy/20 to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-navy/85 px-2.5 py-1 text-xs font-medium text-gold-light backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-saffron" aria-hidden="true" />
                  <span>{dest.subtitle}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-heading text-xl font-bold text-navy">
                    {dest.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                    {dest.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-stone/70 pt-5">
                  <a
                    href={buildWhatsAppUrl(dest.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-navy bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-saffron hover:bg-saffron"
                  >
                    <span>Enquire for Taxi</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Second visual feature: Beyond Ayodhya */}
        <Reveal delay={0.1} className="mt-16">
          <div className="relative overflow-hidden rounded-2xl border border-stone bg-navy text-white shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-72 lg:col-span-6 lg:min-h-[24rem]">
                <img
                  src={HERO_MEDIA.beyondAyodhya}
                  alt="Scenic boats along a sacred river confluence representing travel beyond Ayodhya"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy/95"
                />
              </div>

              <div className="relative flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-14">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
                  <span className="h-[1.5px] w-6 bg-gold-light" aria-hidden="true" />
                  Outstation &amp; Regional Travel
                </span>

                <h3 className="mt-3 font-heading text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                  Your Journey Doesn&apos;t End in Ayodhya
                </h3>

                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Planning onward travel beyond Ayodhya? Reach out to discuss
                  outstation cab requirements, family trips, and travel plans
                  suited to your schedule and vehicle preference.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Ayodhya Cabs, I would like to enquire about an outstation journey beyond Ayodhya.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-saffron px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigateSection('book-ride')}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-light hover:bg-white/15"
                  >
                    <span>Plan Outstation Trip</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
