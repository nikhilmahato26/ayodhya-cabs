import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CalendarCheck } from 'lucide-react'
import { TOUR_CATEGORIES } from '../config/business'
import { TOUR_MEDIA } from '../config/media'
import type { TourCategoryItem } from '../types'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { SectionHeading } from './SectionHeading'

interface TourPackagesProps {
  onSelectTripType: (tripType: TourCategoryItem['tripTypeValue']) => void
}

export function TourPackages({ onSelectTripType }: TourPackagesProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="packages-heading"
          eyebrow="Tour Enquiries"
          title="Plan a Journey Worth Remembering"
          description="Whether you are planning a spiritual visit, a family outing or a longer holiday, contact Ayodhya Cabs to discuss your travel requirements."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TOUR_CATEGORIES.map((category, index) => (
            <motion.article
              key={category.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-stone bg-white shadow-sm transition-all duration-200 hover:border-saffron/45 hover:shadow-md sm:flex-row"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-sand sm:aspect-auto sm:w-52 lg:w-60">
                <img
                  src={TOUR_MEDIA[category.imageKey]}
                  alt={category.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center rounded-md bg-saffron-soft px-2.5 py-1 text-xs font-semibold text-saffron">
                    {category.badge}
                  </span>

                  <h3 className="mt-3 font-heading text-xl font-bold text-navy">
                    {category.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone/70 pt-4">
                  <a
                    href={buildWhatsAppUrl(category.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-saffron px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectTripType(category.tripTypeValue)}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-stone bg-ivory px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-saffron hover:text-saffron"
                  >
                    <CalendarCheck className="h-4 w-4 text-saffron" aria-hidden="true" />
                    <span>Enquiry Form</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
