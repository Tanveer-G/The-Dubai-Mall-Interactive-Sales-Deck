// app/leasing/page.tsx
import type { Metadata } from 'next'
import SectionLuxury from '@/components/sections/SectionLuxury'
import CTASection from '@/components/sections/CTASection'
import Modal from '@/components/ui/Modal'

export const metadata: Metadata = {
  title: 'Leasing | The Dubai Mall',
  description: 'Explore leasing opportunities at The Dubai Mall — luxury flagships, mid-tier retail, F&B, and pop-up spaces.',
}

export default function LeasingPage() {
  return (
    <>
      <Modal />
      <main>
        {/* Leasing hero banner */}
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
            The Dubai Mall · Commercial Leasing
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 6vw, 80px)',
              fontWeight: 300,
              lineHeight: 1.05,
            }}
          >
            Open Your Flagship
            <br />
            <em style={{ fontStyle: 'italic', color: '#D4AF37' }}>Here.</em>
          </h1>
        </div>

        <SectionLuxury />
        <CTASection />
      </main>
    </>
  )
}
