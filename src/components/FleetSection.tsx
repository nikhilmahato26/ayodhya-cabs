import { Info } from 'lucide-react'
import { FLEET_VEHICLES } from '../config/business'
import type { VehicleItem } from '../types'
import { SectionHeading } from './SectionHeading'
import { VehicleCard } from './VehicleCard'

interface FleetSectionProps {
  onSelectVehicleForBooking: (vehicleValue: VehicleItem['bookingValue']) => void
}

export function FleetSection({ onSelectVehicleForBooking }: FleetSectionProps) {
  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="fleet-heading"
            eyebrow="Our Fleet"
            title="Choose the Right Ride for Your Journey"
            description="Explore our available vehicle options for comfortable travel."
          />

          <p className="inline-flex items-start gap-2 rounded-lg border border-stone bg-sand/70 px-3.5 py-2.5 text-xs leading-relaxed text-muted-ink lg:max-w-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
            <span>
              Representative vehicle photographs are displayed to illustrate the
              named vehicle categories. Contact us directly to confirm availability.
            </span>
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FLEET_VEHICLES.map((vehicle, index) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              index={index}
              onSelectForBooking={onSelectVehicleForBooking}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
