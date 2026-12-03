import { ArrowUpRight, CheckCircle2 } from 'lucide-react'

interface WhatsAppRedirectBannerProps {
  whatsappUrl: string
  extraNote?: string
}

export function WhatsAppRedirectBanner({
  whatsappUrl,
  extraNote,
}: WhatsAppRedirectBannerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
          aria-hidden="true"
        />
        <div className="flex-1 text-sm">
          <p className="font-semibold">
            Redirecting you to WhatsApp to send your enquiry to Ayodhya Cabs...
          </p>
          <p className="mt-1 text-xs leading-relaxed text-emerald-900/85">
            {extraNote ??
              'Your enquiry details are formatted directly for WhatsApp chat and are not saved on a server or treated as a confirmed booking.'}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-emerald-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-900"
          >
            <span>Open WhatsApp Chat</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
