// data/dining.ts
import type { DiningCard } from '@/types'

export const diningCards: DiningCard[] = [
  {
    id: 'waterfront',
    category: 'Gourmet',
    name: 'Waterfront Dining',
    description: 'Al fresco terraces with uninterrupted Burj Khalifa fountain views.',
    image: '/images/asset-5-1.jpg',
    fallbackImage: 'https://picsum.photos/seed/waterfront-dining-golden-hour-burj/600/800',
    alt: 'Waterfront restaurant terrace golden hour champagne Burj Khalifa fountain view',
  },
  {
    id: 'social',
    category: 'Social',
    name: 'The Social Quarter',
    description: 'Curated lounge bars and concept dining for the connected generation.',
    image: '/images/asset-5-2.jpg',
    fallbackImage: 'https://picsum.photos/seed/cocktail-bar-bartender-amber-pour/600/800',
    alt: 'Premium cocktail lounge bar bartender pouring amber coupe glass warm backlit',
  },
  {
    id: 'coffee',
    category: 'Artisan',
    name: 'Artisan Coffee Row',
    description: 'Third-wave specialty roasters alongside premium patisseries.',
    image: '/images/asset-5-3.jpg',
    fallbackImage: 'https://picsum.photos/seed/specialty-coffee-pourover-hands/600/800',
    alt: 'Specialty coffee pour-over hands gooseneck kettle artisan patisserie limestone bar',
  },
  {
    id: 'fusion',
    category: 'International',
    name: 'Global Fusion',
    description: 'Seventy cuisines from five continents under one iconic roof.',
    image: '/images/asset-5-4.jpg',
    fallbackImage: 'https://picsum.photos/seed/omakase-fusion-flatlay-overhead/600/800',
    alt: 'Omakase Japanese-Peruvian fusion cuisine flatlay overhead artisan plating studio',
  },
  {
    id: 'foodhall',
    category: 'Casual',
    name: 'The Grand Foodhall',
    description: 'A curated food market experience for families and explorers.',
    image: '/images/asset-5-5.jpg',
    fallbackImage: 'https://picsum.photos/seed/food-market-hall-families-warm/600/800',
    alt: 'Premium food market hall wide angle families Saturday midday warm pool lighting',
  },
  {
    id: 'private',
    category: 'Premium',
    name: 'Elevated Experiences',
    description: 'Private dining rooms and exclusive chef\'s table experiences.',
    image: '/images/asset-5-6.jpg',
    fallbackImage: 'https://picsum.photos/seed/private-dining-candlelight-eight/600/800',
    alt: 'Private dining room eight-seat candlelight botanical wallcovering garden view below',
  },
]
