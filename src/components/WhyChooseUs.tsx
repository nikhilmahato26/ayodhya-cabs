import { motion, useReducedMotion } from 'framer-motion'
import {
  CarFront,
  Hotel,
  MapPinned,
  PhoneCall,
  PlaneTakeoff,
  Route,
} from 'lucide-react'
import { WHY_CHOOSE_ITEMS } from '../config/business'
import { SectionHeading } from './SectionHeading'

const WHY_ICONS = {
  CarFront,
  Route,
  PlaneTakeoff,
  Hotel,
  MapPinned,
  PhoneCall,
} as const

export function WhyChooseUs() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="bg-navy py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="why-us-heading"
          eyebrow="Why Choose Us"
          title="Travel with Ease. Explore with Confidence."
          description="Practical local coordination in Ayodhya covering vehicle options, taxi travel, tour enquiries, flight bookings, and hotel assistance."
          tone="light"
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, index) => {
            const Icon = WHY_ICONS[item.iconName]
            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-xl border border-white/12 bg-white/[0.04] p-6 transition-colors duration-200 hover:border-gold-light/40 hover:bg-white/[0.07] sm:p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-gold-light/30 bg-saffron/15 text-gold-light">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
