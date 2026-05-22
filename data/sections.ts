// data/sections.ts
import type { SectionMeta } from '@/types'

export const sections: SectionMeta[] = [
  { id: 'hero', label: 'Opening', order: 1 },
  { id: 'why', label: 'Why This Property', order: 2 },
  { id: 'retail', label: 'Retail', order: 3 },
  { id: 'luxury', label: 'Fashion Avenue', order: 4 },
  { id: 'dining', label: 'Dining & Lifestyle', order: 5 },
  { id: 'attractions', label: 'Attractions', order: 6 },
  { id: 'events', label: 'Events & Platform', order: 7 },
  { id: 'cta', label: 'Connect', order: 8 },
]

export const whyStats = [
  { value: 100, suffix: 'M+', label: 'Annual\nVisitors', decimals: false },
  { value: 1200, suffix: '+', label: 'Retail\nStores', decimals: false },
  { value: 12, suffix: 'M', label: 'Sq. Ft.\nGFA', decimals: false },
  { value: 200, suffix: '+', label: 'F&B\nOutlets', decimals: false },
  { value: 4.5, suffix: 'H', label: 'Avg. Dwell\nTime', decimals: true },
  { value: 80, suffix: '+', label: 'Countries\nRepresented', decimals: false },
]

export const whyTags = [
  'High-Income Demographics',
  'Year-Round Footfall',
  'GCC Regional Hub',
  'Tourism Magnet',
  'Tech-Integrated Experience',
]

export const luxuryBrands = [
  'Chanel',
  'Louis Vuitton',
  'Hermès',
  'Dior',
  'Gucci',
  'Cartier',
  'Bulgari',
  '+143',
]

export const leasingTiers = [
  {
    name: 'Prestige',
    price: 'AED 2,800',
    unit: '/sqft/yr from',
    featured: false,
    features: [
      '500–2,000 sq ft',
      'Fashion Avenue positioning',
      'VIP display windows',
      'Concierge tie-in',
      '12-month minimum term',
      'Co-marketing support',
    ],
  },
  {
    name: 'Flagship',
    price: 'Custom',
    unit: 'pricing per sq ft',
    featured: true,
    features: [
      '2,000–15,000+ sq ft',
      'Prime corner/atrium locations',
      'Full façade branding rights',
      'Dedicated events space',
      'VIP access programme',
      'Media & PR amplification',
    ],
  },
  {
    name: 'Concept & Pop-Up',
    price: 'AED 850',
    unit: '/sqft/wk from',
    featured: false,
    features: [
      'From 7 days',
      'Curated high-traffic zones',
      'Plug-and-play fitout',
      'Social amplification',
      'Real-time analytics dashboard',
      'Flexible renewal options',
    ],
  },
]
