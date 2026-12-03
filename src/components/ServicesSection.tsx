import { SERVICES } from '../config/business'
import { SectionHeading } from './SectionHeading'
import { ServiceCard } from './ServiceCard'

interface ServicesSectionProps {
  onNavigateSection: (sectionId: string) => void
}

export function ServicesSection({ onNavigateSection }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-y border-stone/80 bg-sand/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-heading"
          eyebrow="Our Services"
          title="Everything You Need for Your Journey"
          description="Connect directly with Ayodhya Cabs – Sardar Ji Gaadi Waale to arrange cab services or request travel assistance for flights, tour plans, and hotel stays."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onNavigateSection={onNavigateSection}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
