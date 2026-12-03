import { FlightEnquiryForm } from './FlightEnquiryForm'
import { HotelEnquiryForm } from './HotelEnquiryForm'
import { Reveal } from './MotionSection'
import { SectionHeading } from './SectionHeading'

export function TravelDeskSection() {
  return (
    <section
      id="travel-desk"
      aria-labelledby="travel-desk-heading"
      className="bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="travel-desk-heading"
          eyebrow="Travel Assistance"
          title="Need Help Planning Your Travel?"
          description="Send a direct flight ticket or hotel booking enquiry to Ayodhya Cabs. Final availability and pricing are confirmed directly with our team."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <FlightEnquiryForm />
          </Reveal>
          <Reveal delay={0.08}>
            <HotelEnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
