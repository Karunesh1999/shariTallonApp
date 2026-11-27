export type AppRoute = '/' | '/concerts' | '/learn' | '/book' | '/more'

export interface NavigateOptions {
  hash?: string
  bookingType?: string
}

export type NavigateFn = (route: AppRoute, options?: NavigateOptions) => void

export interface ConcertFormat {
  id: string
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  image: string
  imageAlt: string
  bookingType: string
}

export interface MusicTrack {
  id: string
  category: string
  title: string
  subtitle: string
  image: string
  imageAlt: string
  href: string
}

export interface EducationProgram {
  id: string
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  image: string
  imageAlt: string
  tags?: string[]
  infoBox?: {
    title: string
    body: string
  }
  bookingType: string
}

export interface Testimonial {
  id: string
  quote: string
  source: string
}

export interface BookingOption {
  id: string
  icon: string
  title: string
  subtitle: string
  value: string
}

export interface SocialLink {
  id: string
  label: string
  icon: string
  href: string
}

export interface AboutItem {
  id: string
  title: string
  description: string
  hasEnquire?: boolean
}
