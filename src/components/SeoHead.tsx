import { Helmet } from 'react-helmet-async'
import { BUSINESS_INFO, SEO_CONFIG } from '../config/business'

export function SeoHead() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_INFO.fullTitle,
    alternateName: BUSINESS_INFO.brandPhrase,
    url: BUSINESS_INFO.website,
    telephone: '+919120620000',
    email: BUSINESS_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Opposite Shree Ram Hospital, Ayodhya Dham Station Road',
      addressLocality: 'Ayodhya',
      addressRegion: 'Uttar Pradesh',
      postalCode: '224123',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'City',
      name: 'Ayodhya',
    },
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Taxi Services' } },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Flight Ticket Booking' },
      },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tour Packages' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Hotel Bookings' } },
    ],
  }

  return (
    <Helmet>
      <html lang="en" />
      <title>{SEO_CONFIG.title}</title>
      <meta name="description" content={SEO_CONFIG.description} />
      <meta name="keywords" content={SEO_CONFIG.keywords.join(', ')} />
      <link rel="canonical" href={SEO_CONFIG.canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BUSINESS_INFO.fullTitle} />
      <meta property="og:title" content={SEO_CONFIG.title} />
      <meta property="og:description" content={SEO_CONFIG.description} />
      <meta property="og:url" content={SEO_CONFIG.canonicalUrl} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={SEO_CONFIG.title} />
      <meta name="twitter:description" content={SEO_CONFIG.description} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  )
}
