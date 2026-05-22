'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useCarousel } from '@/hooks/useCarousel'
import { diningCards } from '@/data/dining'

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

export default function DiningCarousel() {
  const { scrollRef, scrollLeft, scrollRight, dragHandlers } = useCarousel()

  return (
    <section id="dining" className="dining-section">
      {/* Header */}
      <div className="dining-hdr">
        <Reveal><div className="sec-label">05 — Dining &amp; Lifestyle</div></Reveal>
        <Reveal delay={1}>
          <h2 className="sec-title">
            200+ Outlets.<br /><em>One</em> Unforgettable<br />Table.
          </h2>
        </Reveal>
        <Reveal delay={2}><div className="gline" /></Reveal>
        <Reveal delay={2}>
          <p className="sec-body">
            From waterfront terraces facing the Burj Khalifa to intimate fine-dining ateliers,
            The Dubai Mall&apos;s F&amp;B landscape is a world unto itself.
          </p>
        </Reveal>
      </div>

      {/* Carousel track */}
      <div className="dining-track">
        <div
          className="dining-inner"
          id="dScroll"
          ref={scrollRef}
          {...dragHandlers}
          style={{ transition: 'transform 0.5s cubic-bezier(0.25,0.1,0.25,1)' }}
        >
          {diningCards.map((card) => (
            <div key={card.id} className="dcard">
              {/* Fixed aspect-ratio image — no fill needed here */}
              <Image
                src={card.image}
                alt={card.alt}
                width={340}
                height={453}
                style={{ objectFit: 'cover', width: '100%', height: 'auto', aspectRatio: '3/4', display: 'block' }}
                loading="lazy"
                draggable={false}
                onError={(e) => { ;(e.target as HTMLImageElement).src = card.fallbackImage }}
              />
              <div className="dcard-shimmer" aria-hidden="true" />
              <div className="dcard-body">
                <div className="dcard-cat">{card.category}</div>
                <div className="dcard-name">{card.name}</div>
                <div className="dcard-desc">{card.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrow controls */}
      <div className="dining-arrows">
        <button className="arr-btn" onClick={scrollLeft} aria-label="Scroll dining cards left">←</button>
        <button className="arr-btn" onClick={scrollRight} aria-label="Scroll dining cards right">→</button>
      </div>
    </section>
  )
}
