import { zodResolver } from '@hookform/resolvers/zod'
import { Building2, Info, Send } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'
import {
  createCountSchema,
  createFutureOrTodayDateSchema,
  getLocalTodayDateString,
  nameSchema,
  phoneSchema,
} from '../utils/validation'
import {
  formatHotelEnquiryMessage,
  openWhatsAppChat,
} from '../utils/whatsapp'
import {
  FormField,
  INPUT_BASE_CLASS,
  INPUT_ERROR_CLASS,
} from './FormField'
import { WhatsAppRedirectBanner } from './WhatsAppRedirectBanner'

const hotelSchema = z
  .object({
    name: nameSchema,
    phone: phoneSchema,
    destination: z
      .string()
      .trim()
      .min(2, 'Please enter your preferred destination.'),
    checkInDate: createFutureOrTodayDateSchema('check-in date'),
    checkOutDate: createFutureOrTodayDateSchema('check-out date'),
    guests: createCountSchema('number of guests', 50),
    requirements: z
      .string()
      .trim()
      .max(400, 'Please keep additional requirements under 400 characters.')
      .optional(),
  })
  .refine(
    (data) =>
      !data.checkInDate ||
      !data.checkOutDate ||
      data.checkOutDate >= data.checkInDate,
    {
      message: 'Check-out date must be on or after the check-in date.',
      path: ['checkOutDate'],
    },
  )

type HotelFormValues = z.infer<typeof hotelSchema>

export function HotelEnquiryForm() {
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null)
  const today = getLocalTodayDateString()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HotelFormValues>({
    resolver: zodResolver(hotelSchema),
    defaultValues: {
      name: '',
      phone: '',
      destination: 'Ayodhya',
      checkInDate: '',
      checkOutDate: '',
      guests: '2',
      requirements: '',
    },
  })

  const checkInWatch = useWatch({ control, name: 'checkInDate' })

  const onSubmit = (data: HotelFormValues) => {
    const url = openWhatsAppChat(formatHotelEnquiryMessage(data))
    setRedirectUrl(url)
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-stone bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-start gap-3.5 border-b border-stone pb-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-saffron">
          <Building2 className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold text-navy">
            Hotel Booking Enquiry
          </h3>
          <p className="mt-1 text-sm text-muted-ink">
            Share your dates and preferences for accommodation assistance.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Hotel booking enquiry form"
        className="mt-6 flex flex-1 flex-col justify-between gap-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="hotel-name"
            label="Name"
            required
            error={errors.name?.message}
          >
            <input
              id="hotel-name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'hotel-name-error' : undefined}
              className={`${INPUT_BASE_CLASS} ${errors.name ? INPUT_ERROR_CLASS : ''}`}
              {...register('name')}
            />
          </FormField>

          <FormField
            id="hotel-phone"
            label="Phone Number"
            required
            error={errors.phone?.message}
          >
            <input
              id="hotel-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 9876543210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'hotel-phone-error' : undefined}
              className={`${INPUT_BASE_CLASS} ${errors.phone ? INPUT_ERROR_CLASS : ''}`}
              {...register('phone')}
            />
          </FormField>

          <FormField
            id="hotel-destination"
            label="Destination"
            required
            error={errors.destination?.message}
          >
            <input
              id="hotel-destination"
              type="text"
              placeholder="e.g. Ayodhya / Varanasi"
              aria-invalid={Boolean(errors.destination)}
              aria-describedby={
                errors.destination ? 'hotel-destination-error' : undefined
              }
              className={`${INPUT_BASE_CLASS} ${
                errors.destination ? INPUT_ERROR_CLASS : ''
              }`}
              {...register('destination')}
            />
          </FormField>

          <FormField
            id="hotel-guests"
            label="Number of Guests"
            required
            error={errors.guests?.message}
          >
            <input
              id="hotel-guests"
              type="number"
              min={1}
              max={50}
              inputMode="numeric"
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={errors.guests ? 'hotel-guests-error' : undefined}
              className={`${INPUT_BASE_CLASS} ${errors.guests ? INPUT_ERROR_CLASS : ''}`}
              {...register('guests')}
            />
          </FormField>

          <FormField
            id="hotel-checkin"
            label="Check-in Date"
            required
            error={errors.checkInDate?.message}
          >
            <input
              id="hotel-checkin"
              type="date"
              min={today}
              aria-invalid={Boolean(errors.checkInDate)}
              aria-describedby={
                errors.checkInDate ? 'hotel-checkin-error' : undefined
              }
              className={`${INPUT_BASE_CLASS} ${
                errors.checkInDate ? INPUT_ERROR_CLASS : ''
              }`}
              {...register('checkInDate')}
            />
          </FormField>

          <FormField
            id="hotel-checkout"
            label="Check-out Date"
            required
            error={errors.checkOutDate?.message}
          >
            <input
              id="hotel-checkout"
              type="date"
              min={checkInWatch || today}
              aria-invalid={Boolean(errors.checkOutDate)}
              aria-describedby={
                errors.checkOutDate ? 'hotel-checkout-error' : undefined
              }
              className={`${INPUT_BASE_CLASS} ${
                errors.checkOutDate ? INPUT_ERROR_CLASS : ''
              }`}
              {...register('checkOutDate')}
            />
          </FormField>

          <div className="sm:col-span-2">
            <FormField
              id="hotel-requirements"
              label="Additional Requirements"
              error={errors.requirements?.message}
            >
              <textarea
                id="hotel-requirements"
                rows={2}
                placeholder="Room count, proximity preference, or family stay notes..."
                aria-invalid={Boolean(errors.requirements)}
                aria-describedby={
                  errors.requirements ? 'hotel-requirements-error' : undefined
                }
                className={`${INPUT_BASE_CLASS} min-h-20 resize-y ${
                  errors.requirements ? INPUT_ERROR_CLASS : ''
                }`}
                {...register('requirements')}
              />
            </FormField>
          </div>
        </div>

        <div className="space-y-4">
          <p className="flex items-start gap-2 rounded-lg bg-sand/75 px-3.5 py-2.5 text-xs leading-relaxed text-muted-ink">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
            <span>
              Enquiry only: final room availability and rates must be confirmed
              directly with Ayodhya Cabs.
            </span>
          </p>

          {redirectUrl ? (
            <WhatsAppRedirectBanner
              whatsappUrl={redirectUrl}
              extraNote="Final hotel availability and pricing must be confirmed directly on WhatsApp or phone."
            />
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-saffron disabled:opacity-60"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Submit Hotel Enquiry on WhatsApp</span>
          </button>
        </div>
      </form>
    </div>
  )
}
