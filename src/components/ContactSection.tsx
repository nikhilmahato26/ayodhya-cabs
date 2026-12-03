import {
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { BUSINESS_INFO } from '../config/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { Reveal } from './MotionSection'
import { SectionHeading } from './SectionHeading'

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-stone/80 bg-sand/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact Us"
          title="Let's Plan Your Next Journey"
          description="Reach out by phone, email, or WhatsApp, or visit our local office on Ayodhya Dham Station Road to discuss your taxi, tour, flight, or hotel enquiries."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact cards */}
          <Reveal className="flex flex-col gap-5 lg:col-span-6">
            <div className="rounded-2xl border border-stone bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-saffron uppercase">
                Business Desk
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-navy">
                {BUSINESS_INFO.fullTitle}
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="group flex items-start gap-3.5 rounded-xl border border-stone bg-ivory/70 p-4 transition-colors hover:border-saffron hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-saffron transition-colors group-hover:bg-saffron group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-muted-ink uppercase">
                      Call Us
                    </p>
                    <p className="mt-1 text-sm font-bold text-navy">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 rounded-xl border border-stone bg-ivory/70 p-4 transition-colors hover:border-saffron hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-saffron transition-colors group-hover:bg-saffron group-hover:text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-muted-ink uppercase">
                      WhatsApp
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-navy">
                      <span>Chat Directly</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                    </p>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.emailHref}
                  className="group flex items-start gap-3.5 rounded-xl border border-stone bg-ivory/70 p-4 transition-colors hover:border-saffron hover:bg-white sm:col-span-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-saffron transition-colors group-hover:bg-saffron group-hover:text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-muted-ink uppercase">
                      Email Us
                    </p>
                    <p className="mt-1 break-all text-sm font-bold text-navy">
                      {BUSINESS_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-stone bg-ivory/70 p-4 sm:col-span-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-saffron">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-muted-ink uppercase">
                      Visit Us
                    </p>
                    <address className="mt-1 text-sm leading-relaxed font-medium text-navy not-italic">
                      {BUSINESS_INFO.address.line1}
                      <br />
                      {BUSINESS_INFO.address.line2}
                      <br />
                      {BUSINESS_INFO.address.line3}
                    </address>
                  </div>
                </div>

                <a
                  href={BUSINESS_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 rounded-xl border border-stone bg-ivory/70 p-4 transition-colors hover:border-saffron hover:bg-white sm:col-span-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-saffron transition-colors group-hover:bg-saffron group-hover:text-white">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-muted-ink uppercase">
                      Official Website
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 break-all text-sm font-bold text-navy">
                      <span>{BUSINESS_INFO.website}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Google Maps address embed + link */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone px-6 py-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-navy">
                    Find Us in Ayodhya Dham
                  </h3>
                  <p className="text-xs text-muted-ink">
                    Opposite Shree Ram Hospital, Ayodhya Dham Station Road
                  </p>
                </div>

                <a
                  href={BUSINESS_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-saffron"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="relative min-h-80 flex-1 bg-sand">
                <iframe
                  title="Google Maps location for Ayodhya Cabs, Opposite Shree Ram Hospital, Ayodhya Dham Station Road"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-80 w-full border-0 lg:min-h-[26rem]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
