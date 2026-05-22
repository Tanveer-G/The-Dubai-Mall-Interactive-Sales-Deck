// types/index.ts

export interface Tenant {
  id: string
  category: string
  name: string
  image: string
  fallbackImage: string
  alt: string
  stats: {
    area: string
    growth: string
    metric: string
    metricLabel: string
    score: string
    scoreLabel: string
  }
}

export interface VenueCard {
  id: string
  name: string
  badge: string
  icon: string
  sub: string
  detail: string
  cardImage: string
  cardImageFallback: string
  cardAlt: string
  lightboxImage: string
  lightboxImageFallback: string
  cap: string
  capLabel: string
  area: string
  areaLabel: string
  visitors: string
  visitorsLabel: string
  description: string
}

export interface DiningCard {
  id: string
  category: string
  name: string
  description: string
  image: string
  fallbackImage: string
  alt: string
}

export interface EventCard {
  id: string
  type: string
  name: string
  image: string
  fallbackImage: string
  alt: string
}

export interface NavSection {
  id: string
  label: string
}

export interface FormField {
  id: string
  label: string
  type: 'text' | 'email' | 'select' | 'textarea'
  placeholder?: string
  options?: string[]
  required?: boolean
}

export interface FormResponse {
  success: boolean
  errors?: {
    name?: string
    email?: string
    general?: string
  }
  message?: string
}

export interface SectionMeta {
  id: string
  label: string
  order: number
}

export interface GrowthBar {
  year: string
  height: string // percentage e.g. "62%"
}
