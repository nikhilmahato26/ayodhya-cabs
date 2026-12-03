import { motion, useReducedMotion } from 'framer-motion'
import { BUSINESS_INFO } from '../config/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'

export function FloatingWhatsApp() {
  const prefersReducedMotion = useReducedMotion()
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsAppMessage)

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ayodhya Cabs on WhatsApp"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: 0.25 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      className="fixed right-4 bottom-4 z-30 inline-flex h-14 items-center gap-2.5 rounded-full bg-[#15803D] px-4 text-white shadow-lg shadow-navy/25 ring-2 ring-white/90 transition-colors hover:bg-[#166534] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-6 w-6 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.53 0 .22 5.3.22 11.82c0 2.08.54 4.11 1.58 5.9L.12 23.88l6.31-1.65a11.83 11.83 0 0 0 5.63 1.43h.01c6.53 0 11.83-5.3 11.84-11.82 0-3.16-1.23-6.13-3.39-8.36ZM12.06 21.66h-.01a9.84 9.84 0 0 1-5.02-1.37l-.36-.21-3.74.98 1-3.65-.24-.37a9.83 9.83 0 0 1-1.51-5.22c0-5.43 4.42-9.84 9.86-9.84 2.63 0 5.1 1.02 6.96 2.88a9.77 9.77 0 0 1 2.88 6.96c0 5.43-4.42 9.84-9.82 9.84Zm5.4-7.37c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.93 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.87 1.21 3.07c.15.2 2.09 3.19 5.06 4.47.71.3 1.26.49 1.69.62.71.22 1.35.19 1.86.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"
          fill="currentColor"
        />
      </svg>
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </motion.a>
  )
}
