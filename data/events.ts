// data/events.ts
import type { EventCard } from '@/types'

export const eventCards: EventCard[] = [
  {
    id: 'fashion',
    type: 'Fashion',
    name: 'Haute Couture Week',
    image: '/images/asset-7-1.jpg',
    fallbackImage: 'https://picsum.photos/seed/fashion-week-runway-midnight/600/400',
    alt: 'Fashion week runway midnight blue gown model camera flashes Dubai Mall atrium',
  },
  {
    id: 'concert',
    type: 'Live Music',
    name: 'Global Artist Series',
    image: '/images/asset-7-2.jpg',
    fallbackImage: 'https://picsum.photos/seed/concert-artist-silhouette-stage/600/700',
    alt: 'Live concert artist silhouette stage backlights amber crowd phones Burj Khalifa',
  },
  {
    id: 'auto',
    type: 'Brand Activation',
    name: 'Auto World Premiere',
    image: '/images/asset-7-3.jpg',
    fallbackImage: 'https://picsum.photos/seed/auto-launch-draped-car-atrium/600/450',
    alt: 'Luxury automobile world premiere draped silk white atrium invited guests ring spotlight',
  },
  {
    id: 'expo',
    type: 'Exposition',
    name: 'Tech Summit 2024',
    image: '/images/asset-7-4.jpg',
    fallbackImage: 'https://picsum.photos/seed/exposition-floor-aerial-delegates/600/550',
    alt: 'Convention exposition floor aerial view delegates premium white modular stands',
  },
  {
    id: 'wellness',
    type: 'Lifestyle',
    name: 'Wellness Festival',
    image: '/images/asset-7-5.jpg',
    fallbackImage: 'https://picsum.photos/seed/yoga-wellness-aerial-dawn-grid/600/700',
    alt: 'Yoga wellness festival aerial drone dawn grid formation promenade rose sky',
  },
  {
    id: 'art',
    type: 'Art & Culture',
    name: 'Contemporary Art Fair',
    image: '/images/asset-7-6.jpg',
    fallbackImage: 'https://picsum.photos/seed/art-fair-crimson-painting-gallery/600/400',
    alt: 'Art fair gallery crimson painting man cashmere overcoat contemplating artwork',
  },
  {
    id: 'celebrity',
    type: 'Celebrity',
    name: 'VIP Meet & Greet Series',
    image: '/images/asset-7-7.jpg',
    fallbackImage: 'https://picsum.photos/seed/celebrity-corridor-silhouette/600/500',
    alt: 'Celebrity backstage corridor silhouette handlers blazing white stage door ahead',
  },
  {
    id: 'esports',
    type: 'Esports',
    name: 'Regional Championship',
    image: '/images/asset-7-8.jpg',
    fallbackImage: 'https://picsum.photos/seed/esports-arena-led-neon-crowd/600/600',
    alt: 'Esports championship arena LED wall neon players crowd phones stadium',
  },
]

export const eventStats = [
  { value: '500+', label: 'Events hosted annually' },
  { value: '50K', label: 'Max outdoor capacity' },
  { value: 'AED 2M', label: 'Avg. brand ROI / activation' },
  { value: '180+', label: 'Countries in live audience' },
]
