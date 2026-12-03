import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS_INFO } from '../config/business'
import { HERO_MEDIA } from '../config/media'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { Reveal } from './MotionSection'
import { SectionHeading } from './SectionHeading'

interface AboutSectionProps {
  onNavigateSection: (sectionId: string) => void
}

export function AboutSection({ onNavigateSection }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Split visual composition */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-stone bg-sand shadow-lg">
              <img
                src={HERO_MEDIA.aboutMain}
                alt="Scenic waterfront and heritage architecture at Ram Ki Paidi in Ayodhya"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-4 sm:absolute sm:-right-4 sm:-bottom-6 sm:mt-0 sm:w-64 lg:-right-6">
              <div className="overflow-hidden rounded-xl border-4 border-ivory bg-navy shadow-xl">
                <img
                  src={HERO_MEDIA.aboutInset}
                  alt="Evening lamps illuminating Ram Ki Paidi along the Saryu waterfront in Ayodhya"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="bg-navy px-3.5 py-2.5 text-xs font-medium text-gold-light">
                  Ayodhya Dham • Uttar Pradesh
                </div>
              </div>
            </div>
          </Reveal>

          {/* Narrative and factual location highlight */}
          <Reveal delay={0.08} className="lg:col-span-6 lg:pl-4">
            <SectionHeading
              id="about-heading"
              eyebrow="About Ayodhya Cabs"
              title="Your Trusted Travel Companion in Ayodhya"
            />

            <p className="mt-6 text-base leading-relaxed text-slate-ink sm:text-lg">
              Ayodhya Cabs – Sardar Ji Gaadi Waale is a taxi and travel service
              based in Ayodhya, Uttar Pradesh. We provide taxi services and
              travel-related assistance, including tour packages, flight ticket
              bookings and hotel bookings. Whether you are visiting Ayodhya for a
              spiritual journey, planning a family trip or arranging
              transportation, connect with us to discuss your travel requirements.
            </p>

            {/* Location highlight box */}
            <div className="mt-8 rounded-xl border border-stone bg-sand/70 p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-saffron">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-sm font-bold tracking-wide text-navy uppercase">
                    Local Presence in Ayodhya Dham
                  </p>
                  <address className="mt-1.5 text-sm leading-relaxed text-muted-ink not-italic">
                    {BUSINESS_INFO.address.line1}{' '}
                    {BUSINESS_INFO.address.line2}{' '}
                    {BUSINESS_INFO.address.line3}
                  </address>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigateSection('contact')
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-saffron px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
              >
                <span>Connect With Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-stone bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-saffron hover:text-saffron"
              >
                <MessageCircle className="h-4 w-4 text-saffron" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 px-2 py-2 text-sm font-semibold text-navy transition-colors hover:text-saffron"
              >
                <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

