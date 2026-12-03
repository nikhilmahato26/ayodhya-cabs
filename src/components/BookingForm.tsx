import { zodResolver } from '@hookform/resolvers/zod'
import { MessageCircle, Phone, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  BUSINESS_INFO,
  TRIP_TYPES_FOR_FORM,
  VEHICLE_OPTIONS_FOR_FORM,
} from '../config/business'
import type { TourCategoryItem, VehicleItem } from '../types'
import {
  createCountSchema,
  createFutureOrTodayDateSchema,
  getLocalTodayDateString,
  nameSchema,
  phoneSchema,
} from '../utils/validation'
import {
  formatTaxiEnquiryMessage,
  openWhatsAppChat,
} from '../utils/whatsapp'
import {
  FormField,
  INPUT_BASE_CLASS,
  INPUT_ERROR_CLASS,
} from './FormField'
import { Reveal } from './MotionSection'
import { SectionHeading } from './SectionHeading'
import { WhatsAppRedirectBanner } from './WhatsAppRedirectBanner'

const bookingSchema = z.object({
  fullName: nameSchema,
  phone: phoneSchema,
  pickupLocation: z
    .string()
    .trim()
    .min(2, 'Please enter your pickup location.'),
  dropLocation: z
    .string()
    .trim()
    .min(2, 'Please enter your drop location.'),
  journeyDate: createFutureOrTodayDateSchema('journey date'),
  vehiclePreference: z.enum(VEHICLE_OPTIONS_FOR_FORM, {
    message: 'Please select a vehicle preference.',
  }),
  tripType: z.enum(TRIP_TYPES_FOR_FORM, {
    message: 'Please select a trip type.',
  }),
  passengers: createCountSchema('number of passengers', 60),
  requirements: z
    .string()
    .trim()
    .max(500, 'Please keep additional requirements under 500 characters.')
    .optional(),
})

type BookingFormValues = z.infer<typeof bookingSchema>

interface BookingFormProps {
  selectedVehicle?: VehicleItem['bookingValue']
  selectedTripType?: TourCategoryItem['tripTypeValue']
}

export function BookingForm({
  selectedVehicle,
  selectedTripType,
}: BookingFormProps) {
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null)
  const today = getLocalTodayDateString()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      pickupLocation: '',
      dropLocation: '',
      journeyDate: '',
      vehiclePreference: selectedVehicle ?? 'Innova Crysta',
      tripType: selectedTripType ?? 'Ayodhya Tour',
      passengers: '4',
      requirements: '',
    },
  })

  useEffect(() => {
    if (selectedVehicle) {
      setValue('vehiclePreference', selectedVehicle, { shouldValidate: false })
    }
  }, [selectedVehicle, setValue])

  useEffect(() => {
    if (selectedTripType) {
      setValue('tripType', selectedTripType, { shouldValidate: false })
    }
  }, [selectedTripType, setValue])

  const onSubmit = (data: BookingFormValues) => {
    const message = formatTaxiEnquiryMessage(data)
    const url = openWhatsAppChat(message)
    setRedirectUrl(url)
  }

  return (
    <section
      id="book-ride"
      aria-labelledby="book-ride-heading"
      className="border-y border-stone/80 bg-sand/65 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left guidance column */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeading
                id="book-ride-heading"
                eyebrow="Taxi Enquiry"
                title="Where Would You Like to Go?"
                description="Share your trip details below to send an instant taxi enquiry directly to Ayodhya Cabs – Sardar Ji Gaadi Waale on WhatsApp."
              />

              <div className="mt-8 space-y-4 rounded-xl border border-stone bg-white p-6 shadow-sm">
                <h3 className="font-heading text-base font-bold text-navy">
                  How Taxi Enquiries Work
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-muted-ink">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                    <span>
                      Fill in your pickup point, destination, date, and preferred
                      vehicle model.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                    <span>
                      Submitting opens WhatsApp with your complete, neatly
                      formatted enquiry ready to send.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                    <span>
                      Final vehicle availability and travel details are confirmed
                      directly over call or WhatsApp.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-navy/15 bg-navy p-6 text-white">
              <p className="text-xs font-semibold tracking-[0.18em] text-gold-light uppercase">
                Prefer Speaking Directly?
              </p>
              <p className="mt-2 text-lg font-bold">
                {BUSINESS_INFO.fullTitle}
              </p>
              <p className="mt-1 text-sm text-slate-300">
                {BUSINESS_INFO.address.full}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right interactive enquiry form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Taxi ride enquiry form"
              className="rounded-2xl border border-stone bg-white p-6 shadow-md sm:p-8 lg:p-10"
            >
              <div className="mb-6 flex items-center justify-between border-b border-stone pb-4">
                <div>
                  <h3 className="font-heading text-xl font-bold text-navy">
                    Book Your Ride – Enquiry Form
                  </h3>
                  <p className="mt-1 text-xs text-muted-ink">
                    Fields marked with <span className="text-saffron">*</span> are
                    required.
                  </p>
                </div>
                <MessageCircle
                  className="hidden h-6 w-6 text-saffron sm:block"
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <FormField
                  id="booking-full-name"
                  label="Full Name"
                  required
                  error={errors.fullName?.message}
                >
                  <input
                    id="booking-full-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'booking-full-name-error' : undefined
                    }
                    className={`${INPUT_BASE_CLASS} ${
                      errors.fullName ? INPUT_ERROR_CLASS : ''
                    }`}
                    {...register('fullName')}
                  />
                </FormField>

                <FormField
                  id="booking-phone"
                  label="Phone Number"
                  required
                  error={errors.phone?.message}
                >
                  <input
                    id="booking-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. +91 9876543210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? 'booking-phone-error' : undefined
                    }
                    className={`${INPUT_BASE_CLASS} ${
                      errors.phone ? INPUT_ERROR_CLASS : ''
                    }`}
                    {...register('phone')}
                  />
                </FormField>

                <FormField
                  id="booking-pickup"
                  label="Pickup Location"
                  required
                  error={errors.pickupLocation?.message}
                >
                  <input
                    id="booking-pickup"
                    type="text"
                    placeholder="e.g. Ayodhya Dham Junction / Hotel"
                    aria-invalid={Boolean(errors.pickupLocation)}
                    aria-describedby={
                      errors.pickupLocation ? 'booking-pickup-error' : undefined
                    }
                    className={`${INPUT_BASE_CLASS} ${
                      errors.pickupLocation ? INPUT_ERROR_CLASS : ''
                    }`}
                    {...register('pickupLocation')}
                  />
                </FormField>

                <FormField
                  id="booking-drop"
                  label="Drop Location"
                  required
                  error={errors.dropLocation?.message}
                >
                  <input
                    id="booking-drop"
                    type="text"
                    placeholder="e.g. Ram Mandir / Airport / Outstation City"
                    aria-invalid={Boolean(errors.dropLocation)}
                    aria-describedby={
                      errors.dropLocation ? 'booking-drop-error' : undefined
                    }
                    className={`${INPUT_BASE_CLASS} ${
                      errors.dropLocation ? INPUT_ERROR_CLASS : ''
                    }`}
                    {...register('dropLocation')}
                  />
                </FormField>

                <FormField
                  id="booking-date"
                  label="Journey Date"
                  required
                  error={errors.journeyDate?.message}
                >
                  <input
                    id="booking-date"
                    type="date"
                    min={today}
                    aria-invalid={Boolean(errors.journeyDate)}
                    aria-describedby={
                      errors.journeyDate ? 'booking-date-error' : undefined
                    }
                    className={`${INPUT_BASE_CLASS} ${
                      errors.journeyDate ? INPUT_ERROR_CLASS : ''
                    }`}
                    {...register('journeyDate')}
                  />
                </FormField>

                <FormField
                  id="booking-passengers"
                  label="Number of Passengers"
                  required
                  error={errors.passengers?.message}
                >
                  <input
                    id="booking-passengers"
                    type="number"
                    min={1}
                    max={60}
                    inputMode="numeric"
                    aria-invalid={Boolean(errors.passengers)}
                    aria-describedby={
                      errors.passengers ? 'booking-passengers-error' : undefined
                    }
                    className={`${INPUT_BASE_CLASS} ${
                      errors.passengers ? INPUT_ERROR_CLASS : ''
                    }`}
                    {...register('passengers')}
                  />
                </FormField>

                <FormField
                  id="booking-vehicle"
                  label="Vehicle Preference"
                  required
                  error={errors.vehiclePreference?.message}
                >
                  <select
                    id="booking-vehicle"
                    aria-invalid={Boolean(errors.vehiclePreference)}
                    aria-describedby={
                      errors.vehiclePreference
                        ? 'booking-vehicle-error'
                        : undefined
                    }
                    className={`${INPUT_BASE_CLASS} ${
                      errors.vehiclePreference ? INPUT_ERROR_CLASS : ''
                    }`}
                    {...register('vehiclePreference')}
                  >
                    {VEHICLE_OPTIONS_FOR_FORM.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  id="booking-trip-type"
                  label="Trip Type"
                  required
                  error={errors.tripType?.message}
                >
                  <select
                    id="booking-trip-type"
                    aria-invalid={Boolean(errors.tripType)}
                    aria-describedby={
                      errors.tripType ? 'booking-trip-type-error' : undefined
                    }
                    className={`${INPUT_BASE_CLASS} ${
                      errors.tripType ? INPUT_ERROR_CLASS : ''
                    }`}
                    {...register('tripType')}
                  >
                    {TRIP_TYPES_FOR_FORM.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </FormField>

                <div className="sm:col-span-2">
                  <FormField
                    id="booking-requirements"
                    label="Additional Requirements"
                    error={errors.requirements?.message}
                    hint="Optional: share luggage details, pickup timing, or multi-stop plans."
                  >
                    <textarea
                      id="booking-requirements"
                      rows={3}
                      placeholder="Any special requests, pickup timing, or travel notes..."
                      aria-invalid={Boolean(errors.requirements)}
                      aria-describedby={
                        errors.requirements
                          ? 'booking-requirements-error'
                          : 'booking-requirements-hint'
                      }
                      className={`${INPUT_BASE_CLASS} min-h-24 resize-y ${
                        errors.requirements ? INPUT_ERROR_CLASS : ''
                      }`}
                      {...register('requirements')}
                    />
                  </FormField>
                </div>
              </div>

              {redirectUrl ? (
                <div className="mt-6">
                  <WhatsAppRedirectBanner whatsappUrl={redirectUrl} />
                </div>
              ) : null}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-saffron px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-saffron-hover disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Ride Enquiry on WhatsApp</span>
                </button>

                <p className="text-xs text-muted-ink">
                  Opens WhatsApp with {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
