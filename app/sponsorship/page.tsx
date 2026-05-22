import type { Metadata } from 'next'
import CTASection from '@/components/sections/CTASection'
import EventsMasonry from '@/components/sections/EventsMasonry'

export const metadata: Metadata = {
  title: 'Sponsorship & Partnerships | The Dubai Mall',
  description: 'Brand partnerships, sponsorships, and event activations at The Dubai Mall.',
}

export default function SponsorshipPage() {
  return (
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
          The Dubai Mall · Brand Partnerships
        </div>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(42px, 6vw, 80px)',
            fontWeight: 300,
            lineHeight: 1.05,
          }}
        >
          Activate at the World&apos;s
          <br />
          <em style={{ fontStyle: 'italic', color: '#D4AF37' }}>Most Visited</em> Destination.
        </h1>
      </div>

      <EventsMasonry />
      <CTASection />
    </main>
  )
}
