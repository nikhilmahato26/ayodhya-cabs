import { BUSINESS_INFO } from '../config/business'

/**
 * Builds a properly URL-encoded WhatsApp click-to-chat URL for the business number.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = BUSINESS_INFO.whatsappNumber.replace(/[^\d]/g, '')
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
}

/**
 * Opens WhatsApp in a new browser tab/app window with noopener/noreferrer safety.
 */
export function openWhatsAppChat(message: string): string {
  const url = buildWhatsAppUrl(message)
  window.open(url, '_blank', 'noopener,noreferrer')
  return url
}

export interface TaxiEnquiryPayload {
  fullName: string
  phone: string
  pickupLocation: string
  dropLocation: string
  journeyDate: string
  pickupTime?: string
  vehiclePreference: string
  tripType: string
  serviceMode?: string
  passengers: string
  requirements?: string
}

export function formatTaxiEnquiryMessage(data: TaxiEnquiryPayload): string {
  const lines = [
    'Hello Ayodhya Cabs (Sardar Ji Gaadi Waale),',
    'I would like to enquire about a taxi booking:',
    '',
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
  ]

  if (data.serviceMode) {
    lines.push(`Enquiry Category: ${data.serviceMode}`)
  }

  lines.push(
    `Pickup Location: ${data.pickupLocation}`,
    `Drop Location: ${data.dropLocation}`,
    `Journey Date: ${data.journeyDate}`,
  )

  if (data.pickupTime?.trim()) {
    lines.push(`Pickup Time: ${data.pickupTime.trim()}`)
  }

  lines.push(
    `Vehicle Preference: ${data.vehiclePreference}`,
    `Trip Type: ${data.tripType}`,
    `Number of Passengers: ${data.passengers}`,
  )

  if (data.requirements?.trim()) {
    lines.push(`Additional Requirements: ${data.requirements.trim()}`)
  }

  lines.push('', 'Please share availability and details.')
  return lines.join('\n')
}

export interface FlightEnquiryPayload {
  name: string
  phone: string
  fromCity: string
  toCity: string
  travelDate: string
  passengers: string
}

export function formatFlightEnquiryMessage(data: FlightEnquiryPayload): string {
  return [
    'Hello Ayodhya Cabs (Sardar Ji Gaadi Waale),',
    'I would like to enquire about Flight Ticket Booking assistance:',
    '',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `From City: ${data.fromCity}`,
    `To City: ${data.toCity}`,
    `Travel Date: ${data.travelDate}`,
    `Number of Passengers: ${data.passengers}`,
    '',
    'Please share flight options and pricing.',
  ].join('\n')
}

export interface HotelEnquiryPayload {
  name: string
  phone: string
  destination: string
  checkInDate: string
  checkOutDate: string
  guests: string
  requirements?: string
}

export function formatHotelEnquiryMessage(data: HotelEnquiryPayload): string {
  const lines = [
    'Hello Ayodhya Cabs (Sardar Ji Gaadi Waale),',
    'I would like to enquire about Hotel Booking assistance:',
    '',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Destination: ${data.destination}`,
    `Check-in Date: ${data.checkInDate}`,
    `Check-out Date: ${data.checkOutDate}`,
    `Number of Guests: ${data.guests}`,
  ]

  if (data.requirements?.trim()) {
    lines.push(`Additional Requirements: ${data.requirements.trim()}`)
  }

  lines.push('', 'Please share accommodation options and pricing.')
  return lines.join('\n')
}
