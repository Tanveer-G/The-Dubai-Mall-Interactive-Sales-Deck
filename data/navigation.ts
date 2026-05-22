// data/navigation.ts
import type { NavSection } from '@/types'

export const navSections: NavSection[] = [
  { id: 'hero', label: 'Opening' },
  { id: 'why', label: 'Why This Property' },
  { id: 'retail', label: 'Retail' },
  { id: 'luxury', label: 'Fashion Avenue' },
  { id: 'dining', label: 'Dining & Lifestyle' },
  { id: 'attractions', label: 'Attractions' },
  { id: 'events', label: 'Events & Platform' },
  { id: 'cta', label: 'Connect' },
]

export const mobileNavLinks = [
  { href: '#hero', label: 'Opening' },
  { href: '#why', label: 'Why This Property' },
  { href: '#retail', label: 'Retail' },
  { href: '#luxury', label: 'Fashion Avenue' },
  { href: '#dining', label: 'Dining & Lifestyle' },
  { href: '#attractions', label: 'Attractions' },
  { href: '#events', label: 'Events' },
  { href: '#cta', label: 'Connect' },
]
