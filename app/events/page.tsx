import type { Metadata } from 'next'
import EventsMasonry from '@/components/sections/EventsMasonry'
import AttractionsGrid from '@/components/sections/AttractionsGrid'
import CTASection from '@/components/sections/CTASection'
import Lightbox from '@/components/ui/Lightbox'

export const metadata: Metadata = {
  title: 'Events & Venues | The Dubai Mall',
  description: 'World-class event hosting at The Dubai Mall — concerts, brand activations, conventions, and more.',
}

export default function EventsPage() {
  return (
    <>
      <Lightbox />
      <main>
        {/* Header */}
        <div
          style={{
            paddingTop: 120,
            paddingBottom: 80,
            background: '#000',
            textAlign: 'center',
            borderBottom: '1px solid rgba(212,175,55,0.2)',
          }}
        >
          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: '#D4AF37',
              marginBottom: 20,
            }}
          >
            The Dubai Mall · Event Platform
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 6vw, 80px)',
              fontWeight: 300,
              lineHeight: 1.05,
            }}
          >
            500+ Events.
            <br />
            <em style={{ fontStyle: 'italic', color: '#D4AF37' }}>One Stage.</em>
          </h1>
        </div>

        <EventsMasonry />
        <AttractionsGrid />
        <CTASection />
      </main>
    </>
  )
}
