import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Building2, Car, Compass, Plane } from 'lucide-react'
import type { ServiceItem } from '../types'
import { buildWhatsAppUrl } from '../utils/whatsapp'

interface ServiceCardProps {
  service: ServiceItem
  index: number
  onNavigateSection: (sectionId: string) => void
}

const SERVICE_ICONS = {
  Car,
  Plane,
  Compass,
  Building2,
} as const

export function ServiceCard({
  service,
  index,
  onNavigateSection,
}: ServiceCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const Icon = SERVICE_ICONS[service.iconName]

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="group flex h-full flex-col justify-between rounded-xl border border-stone bg-white p-6 shadow-sm transition-all duration-200 hover:border-saffron/45 hover:shadow-md sm:p-7"
    >
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-saffron/20 bg-saffron-soft text-saffron transition-colors duration-200 group-hover:bg-saffron group-hover:text-white">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <h3 className="mt-5 font-heading text-xl font-bold text-navy">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
          {service.description}
        </p>
      </div>

      <div className="mt-7 flex flex-col gap-2.5 border-t border-stone/70 pt-5">
        <a
          href={buildWhatsAppUrl(service.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron"
        >
          <span>{service.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => onNavigateSection(service.targetSectionId)}
          className="inline-flex min-h-10 items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold tracking-wide text-muted-ink uppercase transition-colors hover:bg-sand hover:text-navy"
        >
          Open Enquiry Details
        </button>
      </div>
    </motion.article>
  )
}
