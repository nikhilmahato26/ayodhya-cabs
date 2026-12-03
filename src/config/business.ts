import type {
  DestinationItem,
  NavLinkItem,
  ServiceItem,
  TourCategoryItem,
  VehicleItem,
  WhyChooseItem,
} from '../types'

export const BUSINESS_INFO = {
  name: 'Ayodhya Cabs',
  brandPhrase: 'Sardar Ji Gaadi Waale',
  fullTitle: 'Ayodhya Cabs – Sardar Ji Gaadi Waale',
  footerTagline: 'Your Journey, Our Responsibility.',
  website: 'https://www.ayodhyacabs.co.in',
  websiteDisplay: 'www.ayodhyacabs.co.in',
  phoneDisplay: '+91 9120620000',
  phoneHref: 'tel:+919120620000',
  whatsappNumber: '919120620000',
  email: 'ayodhyacabsprovider@gmail.com',
  emailHref: 'mailto:ayodhyacabsprovider@gmail.com',
  address: {
    line1: 'Opposite Shree Ram Hospital,',
    line2: 'Ayodhya Dham Station Road,',
    line3: 'Ayodhya, Uttar Pradesh – 224123, India.',
    full: 'Opposite Shree Ram Hospital, Ayodhya Dham Station Road, Ayodhya, Uttar Pradesh – 224123, India',
  },
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Opposite+Shree+Ram+Hospital%2C+Ayodhya+Dham+Station+Road%2C+Ayodhya%2C+Uttar+Pradesh+224123%2C+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Opposite+Shree+Ram+Hospital,+Ayodhya+Dham+Station+Road,+Ayodhya,+Uttar+Pradesh+224123,+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  defaultWhatsAppMessage:
    'Hello Ayodhya Cabs, I would like to enquire about your taxi and travel services.',
} as const

export const SEO_CONFIG = {
  title: 'Ayodhya Cabs | Taxi Service, Tour Packages & Travel Booking in Ayodhya',
  description:
    'Explore Ayodhya with Ayodhya Cabs – Sardar Ji Gaadi Waale. Enquire about taxi services, tour packages, flight tickets and hotel bookings.',
  canonicalUrl: 'https://www.ayodhyacabs.co.in',
  keywords: [
    'Ayodhya Cabs',
    'Sardar Ji Gaadi Waale',
    'Taxi Service in Ayodhya',
    'Ayodhya Dham taxi booking',
    'Ayodhya tour packages enquiry',
    'Flight ticket booking Ayodhya',
    'Hotel booking Ayodhya',
    'Innova Crysta Ayodhya',
    'Tempo Traveller Ayodhya',
  ],
} as const

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Our Services', href: '#services', sectionId: 'services' },
  { label: 'Our Fleet', href: '#fleet', sectionId: 'fleet' },
  { label: 'Tour Packages', href: '#packages', sectionId: 'packages' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'taxi',
    title: 'Taxi Services',
    description:
      'Explore Ayodhya and travel to your preferred destinations with convenient taxi service options.',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about Taxi Services.',
    ctaLabel: 'Enquire Now',
    targetSectionId: 'book-ride',
    iconName: 'Car',
  },
  {
    id: 'flight',
    title: 'Flight Ticket Booking',
    description:
      'Get assistance with flight ticket booking for your upcoming travel plans.',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about Flight Ticket Booking assistance.',
    ctaLabel: 'Enquire Now',
    targetSectionId: 'travel-desk',
    iconName: 'Plane',
  },
  {
    id: 'tour',
    title: 'Tour Packages',
    description:
      'Plan your next trip with travel package enquiries for destinations and journeys that matter to you.',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about Tour Packages.',
    ctaLabel: 'Enquire Now',
    targetSectionId: 'packages',
    iconName: 'Compass',
  },
  {
    id: 'hotel',
    title: 'Hotel Bookings',
    description:
      'Connect with us for hotel booking assistance and accommodation enquiries.',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about Hotel Bookings.',
    ctaLabel: 'Enquire Now',
    targetSectionId: 'travel-desk',
    iconName: 'Building2',
  },
]

export const VEHICLE_OPTIONS_FOR_FORM = [
  'Ciaz',
  'Dzire',
  'Kia Carens',
  'Innova Crysta',
  '17-Seater Tempo Traveller',
  'Other Vehicle',
] as const

export const TRIP_TYPES_FOR_FORM = [
  'Local',
  'Outstation',
  'Ayodhya Tour',
  'Other',
] as const

export const FLEET_VEHICLES: VehicleItem[] = [
  {
    id: 'maruti-suzuki-ciaz',
    name: 'Maruti Suzuki Ciaz',
    category: 'Sedan',
    description: 'A comfortable sedan option for everyday and longer journeys.',
    imageKey: 'ciaz',
    imageAlt: 'Representative photograph of a Maruti Suzuki Ciaz sedan',
    isRepresentativePhoto: true,
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about booking a Maruti Suzuki Ciaz.',
    bookingValue: 'Ciaz',
  },
  {
    id: 'maruti-suzuki-dzire',
    name: 'Maruti Suzuki Dzire',
    category: 'Sedan',
    description: 'A practical choice for city travel and convenient journeys.',
    imageKey: 'dzire',
    imageAlt: 'Representative photograph of a Maruti Suzuki Dzire sedan',
    isRepresentativePhoto: true,
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about booking a Maruti Suzuki Dzire.',
    bookingValue: 'Dzire',
  },
  {
    id: 'kia-carens',
    name: 'Kia Carens',
    category: 'Family Vehicle',
    description: 'A spacious vehicle option for family and group travel.',
    imageKey: 'carens',
    imageAlt: 'Representative photograph of a Kia Carens family vehicle',
    isRepresentativePhoto: true,
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about booking a Kia Carens.',
    bookingValue: 'Kia Carens',
  },
  {
    id: 'toyota-innova-crysta',
    name: 'Toyota Innova Crysta',
    category: 'Premium MUV',
    description: 'A premium and spacious option for comfortable journeys.',
    imageKey: 'innova',
    imageAlt: 'Representative photograph of a Toyota Innova Crysta MUV',
    isRepresentativePhoto: true,
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about booking a Toyota Innova Crysta.',
    bookingValue: 'Innova Crysta',
  },
  {
    id: 'tempo-traveller-17',
    name: '17-Seater Tempo Traveller',
    category: 'Group Travel',
    description:
      'A suitable option for group journeys, family trips and larger travel requirements.',
    imageKey: 'tempo',
    imageAlt: 'Representative photograph of a Tempo Traveller passenger van',
    isRepresentativePhoto: true,
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about booking a 17-Seater Tempo Traveller.',
    bookingValue: '17-Seater Tempo Traveller',
  },
  {
    id: 'additional-vehicles',
    name: 'Additional Vehicle Options',
    category: 'Custom Enquiries',
    description: 'Contact us to enquire about other available vehicle options.',
    imageKey: 'additional',
    imageAlt: 'Travel vehicle journey on an Indian highway for custom cab enquiries',
    isRepresentativePhoto: true,
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about additional available vehicle options.',
    bookingValue: 'Other Vehicle',
  },
]

export const AYODHYA_DESTINATIONS: DestinationItem[] = [
  {
    id: 'ram-mandir',
    name: 'Shri Ram Janmabhoomi Mandir',
    subtitle: 'Sacred Heart of Ayodhya Dham',
    description:
      'The revered temple dedicated to Prabhu Shri Ram in Ayodhya Dham, welcoming pilgrims from across India and around the world.',
    imageKey: 'ramMandir',
    imageAlt: 'Shri Ram Janmabhoomi Mandir in Ayodhya Dham',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire for a taxi to visit Shri Ram Janmabhoomi Mandir.',
  },
  {
    id: 'hanuman-garhi',
    name: 'Hanuman Garhi',
    subtitle: 'Historic Hilltop Shrine',
    description:
      'A celebrated 10th-century temple atop a mound in central Ayodhya dedicated to Lord Hanuman, reached via a grand flight of steps.',
    imageKey: 'hanumanGarhi',
    imageAlt: 'Hanuman Garhi temple entrance and architecture in Ayodhya',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire for a taxi to visit Hanuman Garhi.',
  },
  {
    id: 'kanak-bhawan',
    name: 'Kanak Bhawan',
    subtitle: 'Palatial Temple Courtyard',
    description:
      'Known for its serene courtyard and golden-crowned idols of Shri Ram and Mata Sita, Kanak Bhawan is one of Ayodhya’s most treasured shrines.',
    imageKey: 'kanakBhawan',
    imageAlt: 'Kanak Bhawan temple architecture in Ayodhya',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire for a taxi to visit Kanak Bhawan.',
  },
  {
    id: 'saryu-river',
    name: 'Saryu River',
    subtitle: 'Sacred Waters & Evening Aarti',
    description:
      'Flowing gently along the ancient city of Ayodhya, the sacred Saryu riverbanks offer peaceful morning vistas and devotion-filled evenings.',
    imageKey: 'saryuRiver',
    imageAlt: 'Serene view of the Saryu River banks in Ayodhya',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire for a taxi to visit the Saryu River.',
  },
  {
    id: 'ram-ki-paidi',
    name: 'Ram Ki Paidi',
    subtitle: 'Stepped Ghats Along Saryu',
    description:
      'A picturesque series of ghats along the Saryu riverfront where visitors gather for reflection, walks, and illuminated festival evenings.',
    imageKey: 'ramKiPaidi',
    imageAlt: 'Ram Ki Paidi ghats along the waterfront in Ayodhya',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire for a taxi to visit Ram Ki Paidi.',
  },
  {
    id: 'guptar-ghat',
    name: 'Guptar Ghat',
    subtitle: 'Tranquil Riverside Heritage',
    description:
      'A quiet riverside ghat steeped in Ramayana tradition along the Saryu, admired for its calm setting and historic temple complex.',
    imageKey: 'guptarGhat',
    imageAlt: 'Temple complex and riverfront at Guptar Ghat in Ayodhya',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire for a taxi to visit Guptar Ghat.',
  },
]

export const TOUR_CATEGORIES: TourCategoryItem[] = [
  {
    id: 'ayodhya-spiritual',
    title: 'Ayodhya Spiritual Tours',
    badge: 'Local Pilgrimage',
    description:
      'Enquire about cab travel tailored around temple darshan, riverfront ghats, and sacred sites across Ayodhya Dham.',
    imageKey: 'spiritual',
    imageAlt: 'Illuminated Ram Ki Paidi ghats during evening celebrations in Ayodhya',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about Ayodhya Spiritual Tours.',
    tripTypeValue: 'Ayodhya Tour',
  },
  {
    id: 'family-travel',
    title: 'Family Travel',
    badge: 'Group & Family Comfort',
    description:
      'Discuss spacious vehicle choices including sedans, family MUVs, or Tempo Travellers suited to your family’s schedule.',
    imageKey: 'family',
    imageAlt: 'Spacious family travel vehicle suitable for comfortable road trips',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about Family Travel tour options.',
    tripTypeValue: 'Ayodhya Tour',
  },
  {
    id: 'outstation-journeys',
    title: 'Outstation Journeys',
    badge: 'Regional Travel',
    description:
      'Connect with us to discuss outstation taxi requirements from Ayodhya to regional cultural and heritage destinations.',
    imageKey: 'outstation',
    imageAlt: 'Evening ghats of Varanasi along the river for outstation travel inspiration',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to enquire about Outstation Journeys from Ayodhya.',
    tripTypeValue: 'Outstation',
  },
  {
    id: 'customized-enquiries',
    title: 'Customized Tour Enquiries',
    badge: 'Tailored Planning',
    description:
      'Share your preferred dates, group size, taxi needs, and travel plans to arrange a journey built around your requirements.',
    imageKey: 'custom',
    imageAlt: 'Historic architectural landmark in Lucknow representing customized North India trips',
    whatsappMessage:
      'Hello Ayodhya Cabs, I would like to make a Customized Tour Enquiry.',
    tripTypeValue: 'Other',
  },
]

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'multiple-vehicles',
    title: 'Multiple Vehicle Options',
    description:
      'Choose from sedans, family MUVs like Kia Carens and Innova Crysta, 17-Seater Tempo Travellers, and other vehicle options.',
    iconName: 'CarFront',
  },
  {
    id: 'taxi-travel-services',
    title: 'Taxi and Travel Services',
    description:
      'Arrange local Ayodhya sightseeing, station transfers, and outstation taxi travel from one convenient local contact.',
    iconName: 'Route',
  },
  {
    id: 'flight-assistance',
    title: 'Flight Ticket Booking Assistance',
    description:
      'Get direct assistance with flight ticket enquiries alongside your ground travel plans.',
    iconName: 'PlaneTakeoff',
  },
  {
    id: 'hotel-assistance',
    title: 'Hotel Booking Assistance',
    description:
      'Reach out for accommodation enquiries and hotel booking guidance tailored to your visit.',
    iconName: 'Hotel',
  },
  {
    id: 'tour-enquiries',
    title: 'Tour Package Enquiries',
    description:
      'Discuss spiritual visits, family trips, and customized multi-stop itineraries directly over phone or WhatsApp.',
    iconName: 'MapPinned',
  },
  {
    id: 'local-contact',
    title: 'Convenient Local Contact in Ayodhya',
    description:
      'Located opposite Shree Ram Hospital on Ayodhya Dham Station Road for straightforward local coordination.',
    iconName: 'PhoneCall',
  },
]
