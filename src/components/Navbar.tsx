import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO, NAV_LINKS } from '../config/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { BrandMark } from './BrandMark'

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void
  activeSection?: string
}

export function Navbar({ onNavigateSection, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault()
    setMobileOpen(false)
    onNavigateSection(sectionId)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-stone/90 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label={`${BUSINESS_INFO.fullTitle} — Return to top`}
          className="min-w-0 rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandMark variant="dark" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId
            return (
              <a
                key={link.sectionId}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.sectionId)}
                className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-saffron'
                    : 'text-slate-ink hover:bg-sand/70 hover:text-navy'
                }`}
              >
                {link.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-saffron"
                  />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg bg-navy px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-saffron focus-visible:ring-2 focus-visible:ring-saffron sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 text-gold-light sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Call Now</span>
            <span className="hidden text-xs font-medium text-slate-300 xl:inline">
              {BUSINESS_INFO.phoneDisplay}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-stone bg-white text-navy transition-colors hover:border-saffron hover:text-saffron lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-stone bg-ivory lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.sectionId
                return (
                  <a
                    key={link.sectionId}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.sectionId)}
                    className={`flex min-h-11 items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-saffron-soft text-saffron'
                        : 'text-slate-ink hover:bg-sand'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                )
              })}

              <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-stone pt-4 sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron"
                >
                  <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-saffron bg-saffron-soft px-4 py-2.5 text-sm font-semibold text-saffron transition-colors hover:bg-saffron hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
