// app/page.tsx
import Navbar from '@/components/Navbar'
import SectionHero from '@/components/sections/SectionHero'
import SectionWhy from '@/components/sections/SectionWhy'
import RetailGrid from '@/components/sections/RetailGrid'
import SectionLuxury from '@/components/sections/SectionLuxury'
import DiningCarousel from '@/components/sections/DiningCarousel'
import AttractionsGrid from '@/components/sections/AttractionsGrid'
import EventsMasonry from '@/components/sections/EventsMasonry'
import CTASection from '@/components/sections/CTASection'
import DotNav from '@/components/ui/DotNav'
import CustomCursor from '@/components/ui/CustomCursor'
import MobileDrawer from '@/components/ui/MobileDrawer'
import Modal from '@/components/ui/Modal'
import Lightbox from '@/components/ui/Lightbox'

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <MobileDrawer />
      <DotNav />
      <Modal />
      <Lightbox />

      <main>
        <SectionHero />
        <SectionWhy />
        <RetailGrid />
        <SectionLuxury />
        <DiningCarousel />
        <AttractionsGrid />
        <EventsMasonry />
        <CTASection />
      </main>
    </>
  )
}
