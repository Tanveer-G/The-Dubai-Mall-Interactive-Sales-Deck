'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useModal } from '@/context/ModalContext'
import { luxuryBrands } from '@/data/sections'

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.unobserve(el) } },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal${visible ? ' visible' : ''}${delay ? ` d${delay}` : ''}`}>
      {children}
    </div>
  )
}

export default function SectionLuxury() {
  const { openLeasing } = useModal()

  return (
    <section id="luxury" className="luxury-section">
      <div className="lux-pattern" aria-hidden="true" />

      <div className="lux-inner">
        {/* ── Image ── */}
        <Reveal>
          <div className="lux-img-wrap">
            {/* Intrinsic dimensions — no fill needed */}
            <Image
              src="/images/asset-4-1.jpg"
              alt="Fashion Avenue luxury wing — woman in ivory coat at dawn"
              width={600}
              height={750}
              style={{
                objectFit: 'cover',
                width: '100%',
                height: 'auto',
                aspectRatio: '4/5',
                display: 'block',
                filter: 'brightness(0.75) saturate(0.5)',
              }}
              loading="lazy"
              onError={(e) => {
                ;(e.target as HTMLImageElement).src =
                  'https://picsum.photos/seed/fashion-avenue-woman-ivory-coat/800/1000'
              }}
            />
            <div className="lux-img-frame" aria-hidden="true" />
          </div>
        </Reveal>

        {/* ── Content ── */}
        <div>
          <Reveal><div className="sec-label">04 — Fashion Avenue</div></Reveal>
          <Reveal delay={1}><div className="gline" /></Reveal>
          <Reveal delay={1}>
            <p className="lux-tagline">
              The region&apos;s densest concentration of luxury flagships.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <p className="lux-body">
              Fashion Avenue is a destination within a destination — a five-star luxury retail
              environment housing over 150 of the world&apos;s most prestigious brands. Marble
              corridors, bespoke interiors, and VIP concierge services create an atmosphere
              befitting the world&apos;s most discerning clientele.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="lux-brands">
              {luxuryBrands.map((brand) => (
                <div key={brand} className="lux-badge">{brand}</div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={3}>
            <button className="btn-gold" id="openModal" onClick={openLeasing}>
              View Leasing Deck
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
