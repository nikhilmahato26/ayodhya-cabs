import {
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import {
  BUSINESS_INFO,
  FLEET_VEHICLES,
  NAV_LINKS,
  SERVICES,
} from '../config/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { BrandMark } from './BrandMark'

interface FooterProps {
  onNavigateSection: (sectionId: string) => void
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ onNavigateSection }: FooterProps) {

  return (
    <footer className="border-t border-white/10 bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                onNavigateSection('home')
              }}
              aria-label={`${BUSINESS_INFO.fullTitle} — Back to top`}
              className="inline-block"
            >
              <BrandMark variant="light" />
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Ayodhya Cabs – Sardar Ji Gaadi Waale offers taxi services,
              tour package enquiries, flight ticket booking assistance, and hotel
              booking support from Ayodhya, Uttar Pradesh.
            </p>

            <p className="mt-5 border-l-2 border-saffron pl-3 font-heading text-base font-bold text-gold-light">
              {BUSINESS_INFO.footerTagline}
            </p>

            <div className="mt-6">
              <a
                href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-saffron px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xs font-bold tracking-[0.2em] text-gold-light uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.sectionId}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigateSection(link.sectionId)
                    }}
                    className="inline-block py-0.5 text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Fleet */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-bold tracking-[0.2em] text-gold-light uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.targetSectionId}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigateSection(service.targetSectionId)
                    }}
                    className="inline-block py-0.5 text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-7 font-heading text-xs font-bold tracking-[0.2em] text-gold-light uppercase">
              Fleet Options
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {FLEET_VEHICLES.map((vehicle) => (
                <li key={vehicle.id}>
                  <a
                    href="#fleet"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigateSection('fleet')
                    }}
                    className="inline-block py-0.5 text-slate-300 transition-colors hover:text-white"
                  >
                    {vehicle.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-bold tracking-[0.2em] text-gold-light uppercase">
              Contact Details
            </h2>

            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-start gap-2.5 text-slate-200 transition-colors hover:text-gold-light"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                    aria-hidden="true"
                  />
                  <span className="font-semibold">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>

              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-start gap-2.5 break-all text-slate-300 transition-colors hover:text-gold-light"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>

              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                  aria-hidden="true"
                />
                <address className="leading-relaxed not-italic">
                  {BUSINESS_INFO.address.line1}{' '}
                  {BUSINESS_INFO.address.line2}{' '}
                  {BUSINESS_INFO.address.line3}
                </address>
              </li>

              <li>
                <a
                  href={BUSINESS_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-slate-300 transition-colors hover:text-gold-light"
                >
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_INFO.websiteDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {BUSINESS_INFO.fullTitle}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.footerTagline}</p>
        </div>
      </div>
    </footer>
  )
}
