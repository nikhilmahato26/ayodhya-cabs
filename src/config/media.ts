import brandLogo from '../assets/images/brand-logo.png'
import heroAyodhya from '../assets/images/hero-ayodhya.jpg'
import beyondAyodhya from '../assets/images/beyond-ayodhya.jpg'
import destRamMandir from '../assets/images/dest-ram-mandir.jpg'
import destHanumanGarhi from '../assets/images/dest-hanuman-garhi.jpg'
import destKanakBhawan from '../assets/images/dest-kanak-bhawan.jpg'
import destSaryuRiver from '../assets/images/dest-saryu-river.jpg'
import destRamKiPaidi from '../assets/images/dest-ram-ki-paidi.jpg'
import destGuptarGhat from '../assets/images/dest-guptar-ghat.jpg'
import fleetCiaz from '../assets/images/fleet-ciaz.jpg'
import fleetDzire from '../assets/images/fleet-dzire.jpg'
import fleetCarens from '../assets/images/fleet-carens.jpg'
import fleetInnovaCrysta from '../assets/images/fleet-innova-crysta.jpg'
import fleetTempoTraveller from '../assets/images/fleet-tempo-traveller.jpg'
import fleetAdditional from '../assets/images/fleet-additional.jpg'
import tourSpiritual from '../assets/images/tour-spiritual.jpg'
import tourFamily from '../assets/images/tour-family.jpg'
import tourOutstation from '../assets/images/tour-outstation.jpg'
import tourCustom from '../assets/images/tour-custom.jpg'

export const BRAND_MEDIA = {
  logo: brandLogo,
} as const

export const HERO_MEDIA = {
  main: heroAyodhya,
  aboutMain: destRamKiPaidi,
  aboutInset: tourSpiritual,
  beyondAyodhya,
}

export const FLEET_MEDIA = {
  ciaz: fleetCiaz,
  dzire: fleetDzire,
  carens: fleetCarens,
  innova: fleetInnovaCrysta,
  tempo: fleetTempoTraveller,
  additional: fleetAdditional,
} as const

export const DESTINATION_MEDIA = {
  ramMandir: destRamMandir,
  hanumanGarhi: destHanumanGarhi,
  kanakBhawan: destKanakBhawan,
  saryuRiver: destSaryuRiver,
  ramKiPaidi: destRamKiPaidi,
  guptarGhat: destGuptarGhat,
} as const

export const TOUR_MEDIA = {
  spiritual: tourSpiritual,
  family: tourFamily,
  outstation: tourOutstation,
  custom: tourCustom,
} as const
