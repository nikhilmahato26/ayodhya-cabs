import { zodResolver } from '@hookform/resolvers/zod'
import {
  Calendar,
  Car,
  Clock,
  Compass,
  LocateFixed,
  MapPin,
  Phone,
  Plane,
  Route,
  Send,
  TrainFront,
  User,
  Users,
  Zap,
} from 'lucide-react'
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
import { formatTaxiEnquiryMessage, openWhatsAppChat } from '../utils/whatsapp'
import { WhatsAppRedirectBanner } from './WhatsAppRedirectBanner'

type QuickModeId = 'outstation' | 'airport' | 'railway' | 'local'

interface QuickModeConfig {
  id: QuickModeId
  label: string
  serviceModeLabel: string
  defaultTripType: (typeof TRIP_TYPES_FOR_FORM)[number]
  pickupPlaceholder: string
  dropPlaceholder: string
  icon: typeof Route
}

const QUICK_MODES: QuickModeConfig[] = [
  {
    id: 'outstation',
    label: 'Outstation',
    serviceModeLabel: 'Outstation Cab Enquiry',
    defaultTripType: 'Outstation',
    pickupPlaceholder: 'e.g. Ayodhya Hotel / Home',
    dropPlaceholder: 'e.g. Varanasi / Lucknow',
    icon: Route,
  },
  {
    id: 'airport',
    label: 'Airport',
    serviceModeLabel: 'Airport Transfer Enquiry',
    defaultTripType: 'Local',
    pickupPlaceholder: 'e.g. Ayodhya Airport',
    dropPlaceholder: 'e.g. Ayodhya Dham / Hotel',
    icon: Plane,
  },
  {
    id: 'railway',
    label: 'Railway',
    serviceModeLabel: 'Railway Station Pickup / Drop',
    defaultTripType: 'Local',
    pickupPlaceholder: 'e.g. Ayodhya Dham Junction',
    dropPlaceholder: 'e.g. Hotel / Darshan Area',
    icon: TrainFront,
  },
  {
    id: 'local',
    label: 'Local / Tour',
    serviceModeLabel: 'Ayodhya Local & Darshan Tour',
    defaultTripType: 'Ayodhya Tour',
    pickupPlaceholder: 'e.g. Ayodhya Hotel',
    dropPlaceholder: 'e.g. Ram Mandir & Ghats',
    icon: Compass,
  },
]

const heroQuickSchema = z.object({
  fullName: nameSchema,
  phone: phoneSchema,
  pickupLocation: z.string().trim().min(2, 'Please enter pickup location.'),
  dropLocation: z.string().trim().min(2, 'Please enter drop location.'),
  journeyDate: createFutureOrTodayDateSchema('pickup date'),
  pickupTime: z.string().trim().min(1, 'Please choose a pickup time.'),
  vehiclePreference: z.enum(VEHICLE_OPTIONS_FOR_FORM, {
    message: 'Please select a vehicle.',
  }),
  tripType: z.enum(TRIP_TYPES_FOR_FORM, {
    message: 'Please select travel type.',
  }),
  passengers: createCountSchema('passengers', 60),
})

type HeroQuickValues = z.infer<typeof heroQuickSchema>

interface HeroQuickEnquiryFormProps {
  selectedVehicle?: VehicleItem['bookingValue']
  selectedTripType?: TourCategoryItem['tripTypeValue']
}

const COMPACT_INPUT_CLASS =
  'min-h-11 w-full rounded-lg border border-stone bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:border-saffron focus:outline-none'

const COMPACT_ERROR_CLASS = 'border-red-600 bg-red-50/40 focus:border-red-700'

export function HeroQuickEnquiryForm({
  selectedVehicle,
  selectedTripType,
}: HeroQuickEnquiryFormProps) {
  const [activeMode, setActiveMode] = useState<QuickModeId>('outstation')
  const [syncedTripType, setSyncedTripType] = useState(selectedTripType)
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null)
  const today = getLocalTodayDateString()

  if (selectedTripType !== syncedTripType) {
    setSyncedTripType(selectedTripType)
    if (selectedTripType === 'Ayodhya Tour') {
      setActiveMode('local')
    } else if (selectedTripType === 'Outstation') {
      setActiveMode('outstation')
    }
  }

  const activeConfig =
    QUICK_MODES.find((m) => m.id === activeMode) ?? QUICK_MODES[0]

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<HeroQuickValues>({
    resolver: zodResolver(heroQuickSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      pickupLocation: '',
      dropLocation: '',
      journeyDate: today,
      pickupTime: '09:00',
      vehiclePreference: selectedVehicle ?? 'Innova Crysta',
      tripType: selectedTripType ?? 'Outstation',
      passengers: '4',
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

  const handleModeChange = (mode: QuickModeConfig) => {
    setActiveMode(mode.id)
    setValue('tripType', mode.defaultTripType, { shouldValidate: false })
  }

  const onSubmit = (data: HeroQuickValues) => {
    const message = formatTaxiEnquiryMessage({
      ...data,
      serviceMode: activeConfig.serviceModeLabel,
    })
    const url = openWhatsAppChat(message)
    setRedirectUrl(url)
  }

  return (
    <div
      id="hero-quick-enquiry"
      className="overflow-hidden rounded-2xl border border-white/20 bg-white text-slate-ink shadow-2xl shadow-black/40"
    >
      {/* Dark Header matching brand navy + saffron lightning accent */}
      <div className="bg-navy px-5 py-4 text-white sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-saffron/20 text-gold-light">
            <Zap className="h-4 w-4 fill-gold-light text-gold-light" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-lg font-bold tracking-tight text-white sm:text-xl">
            Quick Cab Booking Enquiry
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-300 sm:text-[13px]">
          Send your ride details directly to {BUSINESS_INFO.name} on WhatsApp
        </p>
      </div>

      {/* Segmented Category Tabs */}
      <div
        role="tablist"
        aria-label="Cab enquiry category"
        className="grid grid-cols-4 border-b border-stone bg-sand/75"
      >
        {QUICK_MODES.map((mode) => {
          const Icon = mode.icon
          const isSelected = activeMode === mode.id
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleModeChange(mode)}
              className={`relative flex flex-col items-center justify-center gap-1 px-1.5 py-3 text-[11px] font-semibold transition-colors sm:px-2 sm:text-xs ${
                isSelected
                  ? 'bg-white text-saffron'
                  : 'text-muted-ink hover:bg-white/60 hover:text-navy'
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isSelected ? 'text-saffron' : 'text-slate-500'}`}
                aria-hidden="true"
              />
              <span className="truncate">{mode.label}</span>
              {isSelected ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-saffron"
                />
              ) : null}
            </button>
          )
        })}
      </div>

      {/* Form Body */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Quick cab booking enquiry form"
        className="space-y-3.5 p-4 sm:p-6"
      >
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="hero-full-name"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
            >
              <User className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Full Name</span>
              <span className="text-saffron" aria-hidden="true">*</span>
            </label>
            <input
              id="hero-full-name"
              type="text"
              autoComplete="name"
              placeholder="Your Full Name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'hero-full-name-error' : undefined}
              className={`${COMPACT_INPUT_CLASS} ${errors.fullName ? COMPACT_ERROR_CLASS : ''}`}
              {...register('fullName')}
            />
            {errors.fullName ? (
              <p id="hero-full-name-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.fullName.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="hero-phone"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
            >
              <Phone className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Mobile Number</span>
              <span className="text-saffron" aria-hidden="true">*</span>
            </label>
            <input
              id="hero-phone"
              type="tel"
              autoComplete="tel"
              placeholder="10-digit Mobile Number"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'hero-phone-error' : undefined}
              className={`${COMPACT_INPUT_CLASS} ${errors.phone ? COMPACT_ERROR_CLASS : ''}`}
              {...register('phone')}
            />
            {errors.phone ? (
              <p id="hero-phone-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.phone.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="hero-pickup"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
            >
              <MapPin className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Pickup Location</span>
              <span className="text-saffron" aria-hidden="true">*</span>
            </label>
            <input
              id="hero-pickup"
              type="text"
              placeholder={activeConfig.pickupPlaceholder}
              aria-invalid={Boolean(errors.pickupLocation)}
              aria-describedby={errors.pickupLocation ? 'hero-pickup-error' : undefined}
              className={`${COMPACT_INPUT_CLASS} ${errors.pickupLocation ? COMPACT_ERROR_CLASS : ''}`}
              {...register('pickupLocation')}
            />
            {errors.pickupLocation ? (
              <p id="hero-pickup-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.pickupLocation.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="hero-drop"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
            >
              <LocateFixed className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Drop Location</span>
              <span className="text-saffron" aria-hidden="true">*</span>
            </label>
            <input
              id="hero-drop"
              type="text"
              placeholder={activeConfig.dropPlaceholder}
              aria-invalid={Boolean(errors.dropLocation)}
              aria-describedby={errors.dropLocation ? 'hero-drop-error' : undefined}
              className={`${COMPACT_INPUT_CLASS} ${errors.dropLocation ? COMPACT_ERROR_CLASS : ''}`}
              {...register('dropLocation')}
            />
            {errors.dropLocation ? (
              <p id="hero-drop-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.dropLocation.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="hero-date"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
            >
              <Calendar className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Pickup Date</span>
              <span className="text-saffron" aria-hidden="true">*</span>
            </label>
            <input
              id="hero-date"
              type="date"
              min={today}
              aria-invalid={Boolean(errors.journeyDate)}
              aria-describedby={errors.journeyDate ? 'hero-date-error' : undefined}
              className={`${COMPACT_INPUT_CLASS} ${errors.journeyDate ? COMPACT_ERROR_CLASS : ''}`}
              {...register('journeyDate')}
            />
            {errors.journeyDate ? (
              <p id="hero-date-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.journeyDate.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="hero-time"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
            >
              <Clock className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Pickup Time</span>
              <span className="text-saffron" aria-hidden="true">*</span>
            </label>
            <input
              id="hero-time"
              type="time"
              aria-invalid={Boolean(errors.pickupTime)}
              aria-describedby={errors.pickupTime ? 'hero-time-error' : undefined}
              className={`${COMPACT_INPUT_CLASS} ${errors.pickupTime ? COMPACT_ERROR_CLASS : ''}`}
              {...register('pickupTime')}
            />
            {errors.pickupTime ? (
              <p id="hero-time-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.pickupTime.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="hero-vehicle"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
            >
              <Car className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Vehicle Preference</span>
            </label>
            <select
              id="hero-vehicle"
              aria-invalid={Boolean(errors.vehiclePreference)}
              className={COMPACT_INPUT_CLASS}
              {...register('vehiclePreference')}
            >
              {VEHICLE_OPTIONS_FOR_FORM.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="hero-passengers"
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
            >
              <Users className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
              <span>Passengers</span>
            </label>
            <input
              id="hero-passengers"
              type="number"
              min={1}
              max={60}
              inputMode="numeric"
              aria-invalid={Boolean(errors.passengers)}
              aria-describedby={errors.passengers ? 'hero-passengers-error' : undefined}
              className={`${COMPACT_INPUT_CLASS} ${errors.passengers ? COMPACT_ERROR_CLASS : ''}`}
              {...register('passengers')}
            />
            {errors.passengers ? (
              <p id="hero-passengers-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {errors.passengers.message}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="hero-trip-type"
            className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-navy"
          >
            <Compass className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
            <span>Travel Type</span>
          </label>
          <select
            id="hero-trip-type"
            className={COMPACT_INPUT_CLASS}
            {...register('tripType')}
          >
            {TRIP_TYPES_FOR_FORM.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {redirectUrl ? <WhatsAppRedirectBanner whatsappUrl={redirectUrl} /> : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-saffron px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-saffron-hover disabled:opacity-60 sm:text-base"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </button>

        <p className="text-center text-[11px] leading-relaxed text-muted-ink">
          Enquiry only — availability and travel details are confirmed directly
          with {BUSINESS_INFO.name}.
        </p>
      </form>
    </div>
  )
}
