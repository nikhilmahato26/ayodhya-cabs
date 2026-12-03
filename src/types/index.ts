export type ServiceId = 'taxi' | 'flight' | 'tour' | 'hotel'

export interface ServiceItem {
  id: ServiceId
  title: string
  description: string
  whatsappMessage: string
  ctaLabel: string
  targetSectionId: string
  iconName: 'Car' | 'Plane' | 'Compass' | 'Building2'
}

export interface VehicleItem {
  id: string
  name: string
  category: string
  description: string
  imageKey: 'ciaz' | 'dzire' | 'carens' | 'innova' | 'tempo' | 'additional'
  imageAlt: string
  isRepresentativePhoto: boolean
  whatsappMessage: string
  bookingValue:
    | 'Ciaz'
    | 'Dzire'
    | 'Kia Carens'
    | 'Innova Crysta'
    | '17-Seater Tempo Traveller'
    | 'Other Vehicle'
}

export interface DestinationItem {
  id: string
  name: string
  subtitle: string
  description: string
  imageKey:
    | 'ramMandir'
    | 'hanumanGarhi'
    | 'kanakBhawan'
    | 'saryuRiver'
    | 'ramKiPaidi'
    | 'guptarGhat'
  imageAlt: string
  whatsappMessage: string
}

export interface TourCategoryItem {
  id: string
  title: string
  badge: string
  description: string
  imageKey: 'spiritual' | 'family' | 'outstation' | 'custom'
  imageAlt: string
  whatsappMessage: string
  tripTypeValue: 'Local' | 'Outstation' | 'Ayodhya Tour' | 'Other'
}

export interface WhyChooseItem {
  id: string
  title: string
  description: string
  iconName:
    | 'CarFront'
    | 'Route'
    | 'PlaneTakeoff'
    | 'Hotel'
    | 'MapPinned'
    | 'PhoneCall'
}

export interface NavLinkItem {
  label: string
  href: string
  sectionId: string
}
