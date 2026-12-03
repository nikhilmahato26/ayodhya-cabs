import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CalendarCheck } from 'lucide-react'
import { FLEET_MEDIA } from '../config/media'
import type { VehicleItem } from '../types'
import { buildWhatsAppUrl } from '../utils/whatsapp'

interface VehicleCardProps {
  vehicle: VehicleItem
  index: number
  onSelectForBooking: (vehicleValue: VehicleItem['bookingValue']) => void
}

export function VehicleCard({
  vehicle,
  index,
  onSelectForBooking,
}: VehicleCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const imageSrc = FLEET_MEDIA[vehicle.imageKey]

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone bg-white shadow-sm transition-all duration-200 hover:border-saffron/45 hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
        <img
          src={imageSrc}
          alt={vehicle.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-md bg-navy/88 px-3 py-1 text-xs font-semibold tracking-wide text-gold-light backdrop-blur-sm">
          {vehicle.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-heading text-xl font-bold text-navy">
            {vehicle.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
            {vehicle.description}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 border-t border-stone/70 pt-5 sm:flex-row">
          <a
            href={buildWhatsAppUrl(vehicle.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-saffron px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onSelectForBooking(vehicle.bookingValue)}
            title={`Pre-fill ${vehicle.name} in the ride enquiry form`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-stone bg-ivory px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-saffron hover:text-saffron"
          >
            <CalendarCheck className="h-4 w-4 text-saffron" aria-hidden="true" />
            <span>Book Form</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}
