import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AboutSection } from './components/AboutSection'
import { AyodhyaDestinations } from './components/AyodhyaDestinations'
import { BookingForm } from './components/BookingForm'
import { ContactSection } from './components/ContactSection'
import { FleetSection } from './components/FleetSection'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { SeoHead } from './components/SeoHead'
import { ServicesSection } from './components/ServicesSection'
import { TourPackages } from './components/TourPackages'
import { TravelDeskSection } from './components/TravelDeskSection'
import { WhyChooseUs } from './components/WhyChooseUs'
import { NAV_LINKS } from './config/business'
import type { TourCategoryItem, VehicleItem } from './types'

const ROUTE_TO_SECTION: Record<string, string> = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/fleet': 'fleet',
  '/tour-packages': 'packages',
  '/contact': 'contact',
}

function LandingPage() {
  const [activeSection, setActiveSection] = useState<string>('home')
  const [selectedVehicle, setSelectedVehicle] = useState<
    VehicleItem['bookingValue'] | undefined
  >(undefined)
  const [selectedTripType, setSelectedTripType] = useState<
    TourCategoryItem['tripTypeValue'] | undefined
  >(undefined)

  const location = useLocation()
  const navigate = useNavigate()

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(sectionId)
    }
  }, [])

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (location.pathname !== '/') {
        navigate(`/#${sectionId}`)
      } else {
        window.history.replaceState(null, '', `#${sectionId}`)
      }
      scrollToSection(sectionId)
    },
    [location.pathname, navigate, scrollToSection],
  )

  const handleSelectVehicle = useCallback(
    (vehicleValue: VehicleItem['bookingValue']) => {
      setSelectedVehicle(vehicleValue)
      handleNavigateSection('book-ride')
    },
    [handleNavigateSection],
  )

  const handleSelectTripType = useCallback(
    (tripType: TourCategoryItem['tripTypeValue']) => {
      setSelectedTripType(tripType)
      handleNavigateSection('book-ride')
    },
    [handleNavigateSection],
  )

  // Support route navigation (/about, /fleet, etc.) or hash navigation on initial load
  useEffect(() => {
    const targetFromHash = location.hash.replace('#', '')
    const targetFromRoute = ROUTE_TO_SECTION[location.pathname]
    const target = targetFromHash || targetFromRoute

    if (target && target !== 'home') {
      const timer = window.setTimeout(() => scrollToSection(target), 60)
      return () => window.clearTimeout(timer)
    }
  }, [location.hash, location.pathname, scrollToSection])

  // Track active navigation section while scrolling
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.sectionId)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-ivory text-slate-ink">
      <SeoHead />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        onNavigateSection={handleNavigateSection}
        activeSection={activeSection}
      />

      <main id="main-content">
        <HeroSection
          onNavigateSection={handleNavigateSection}
          selectedVehicle={selectedVehicle}
          selectedTripType={selectedTripType}
        />
        <AboutSection onNavigateSection={handleNavigateSection} />
        <ServicesSection onNavigateSection={handleNavigateSection} />
        <FleetSection onSelectVehicleForBooking={handleSelectVehicle} />
        <AyodhyaDestinations onNavigateSection={handleNavigateSection} />
        <TourPackages onSelectTripType={handleSelectTripType} />
        <WhyChooseUs />
        <BookingForm
          selectedVehicle={selectedVehicle}
          selectedTripType={selectedTripType}
        />
        <TravelDeskSection />
        <ContactSection />
      </main>

      <Footer onNavigateSection={handleNavigateSection} />
      <FloatingWhatsApp />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<LandingPage />} />
      <Route path="/services" element={<LandingPage />} />
      <Route path="/fleet" element={<LandingPage />} />
      <Route path="/tour-packages" element={<LandingPage />} />
      <Route path="/contact" element={<LandingPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  )
}
