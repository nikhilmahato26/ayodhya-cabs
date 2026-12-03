import { zodResolver } from '@hookform/resolvers/zod'
import { Info, PlaneTakeoff, Send } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  createCountSchema,
  createFutureOrTodayDateSchema,
  getLocalTodayDateString,
  nameSchema,
  phoneSchema,
} from '../utils/validation'
import {
  formatFlightEnquiryMessage,
  openWhatsAppChat,
} from '../utils/whatsapp'
import {
  FormField,
  INPUT_BASE_CLASS,
  INPUT_ERROR_CLASS,
} from './FormField'
import { WhatsAppRedirectBanner } from './WhatsAppRedirectBanner'

const flightSchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  fromCity: z.string().trim().min(2, 'Please enter the departure city.'),
  toCity: z.string().trim().min(2, 'Please enter the arrival city.'),
  travelDate: createFutureOrTodayDateSchema('travel date'),
  passengers: createCountSchema('number of passengers', 30),
})

type FlightFormValues = z.infer<typeof flightSchema>

export function FlightEnquiryForm() {
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null)
  const today = getLocalTodayDateString()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FlightFormValues>({
    resolver: zodResolver(flightSchema),
    defaultValues: {
      name: '',
      phone: '',
      fromCity: '',
      toCity: '',
      travelDate: '',
      passengers: '1',
    },
  })

  const onSubmit = (data: FlightFormValues) => {
    const url = openWhatsAppChat(formatFlightEnquiryMessage(data))
    setRedirectUrl(url)
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-stone bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start gap-3.5 border-b border-stone pb-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-saffron">
          <PlaneTakeoff className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold text-navy">
            Flight Ticket Enquiry
          </h3>
          <p className="mt-1 text-sm text-muted-ink">
            Request flight ticket assistance for domestic or connecting travel.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Flight ticket enquiry form"
        className="mt-6 flex flex-1 flex-col justify-between gap-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="flight-name"
            label="Name"
            required
            error={errors.name?.message}
          >
            <input
              id="flight-name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'flight-name-error' : undefined}
              className={`${INPUT_BASE_CLASS} ${errors.name ? INPUT_ERROR_CLASS : ''}`}
              {...register('name')}
            />
          </FormField>

          <FormField
            id="flight-phone"
            label="Phone Number"
            required
            error={errors.phone?.message}
          >
            <input
              id="flight-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 9876543210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'flight-phone-error' : undefined}
              className={`${INPUT_BASE_CLASS} ${errors.phone ? INPUT_ERROR_CLASS : ''}`}
              {...register('phone')}
            />
          </FormField>

          <FormField
            id="flight-from"
            label="From City"
            required
            error={errors.fromCity?.message}
          >
            <input
              id="flight-from"
              type="text"
              placeholder="e.g. Delhi / Mumbai / Ayodhya"
              aria-invalid={Boolean(errors.fromCity)}
              aria-describedby={errors.fromCity ? 'flight-from-error' : undefined}
              className={`${INPUT_BASE_CLASS} ${errors.fromCity ? INPUT_ERROR_CLASS : ''}`}
              {...register('fromCity')}
            />
          </FormField>

          <FormField
            id="flight-to"
            label="To City"
            required
            error={errors.toCity?.message}
          >
            <input
              id="flight-to"
              type="text"
              placeholder="e.g. Ayodhya / Lucknow / Varanasi"
              aria-invalid={Boolean(errors.toCity)}
              aria-describedby={errors.toCity ? 'flight-to-error' : undefined}
              className={`${INPUT_BASE_CLASS} ${errors.toCity ? INPUT_ERROR_CLASS : ''}`}
              {...register('toCity')}
            />
          </FormField>

          <FormField
            id="flight-date"
            label="Travel Date"
            required
            error={errors.travelDate?.message}
          >
            <input
              id="flight-date"
              type="date"
              min={today}
              aria-invalid={Boolean(errors.travelDate)}
              aria-describedby={errors.travelDate ? 'flight-date-error' : undefined}
              className={`${INPUT_BASE_CLASS} ${errors.travelDate ? INPUT_ERROR_CLASS : ''}`}
              {...register('travelDate')}
            />
          </FormField>

          <FormField
            id="flight-passengers"
            label="Number of Passengers"
            required
            error={errors.passengers?.message}
          >
            <input
              id="flight-passengers"
              type="number"
              min={1}
              max={30}
              inputMode="numeric"
              aria-invalid={Boolean(errors.passengers)}
              aria-describedby={
                errors.passengers ? 'flight-passengers-error' : undefined
              }
              className={`${INPUT_BASE_CLASS} ${errors.passengers ? INPUT_ERROR_CLASS : ''}`}
              {...register('passengers')}
            />
          </FormField>
        </div>

        <div className="space-y-4">
          <p className="flex items-start gap-2 rounded-lg bg-sand/75 px-3.5 py-2.5 text-xs leading-relaxed text-muted-ink">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
            <span>
              Enquiry only: final ticket availability, schedules, and pricing must
              be confirmed directly with Ayodhya Cabs.
            </span>
          </p>

          {redirectUrl ? (
            <WhatsAppRedirectBanner
              whatsappUrl={redirectUrl}
              extraNote="Final flight availability and fares must be confirmed directly on WhatsApp or phone."
            />
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-saffron disabled:opacity-60"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Submit Flight Enquiry on WhatsApp</span>
          </button>
        </div>
      </form>
    </div>
  )
}
