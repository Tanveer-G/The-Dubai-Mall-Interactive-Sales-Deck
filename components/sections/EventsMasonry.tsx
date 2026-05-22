'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { eventCards, eventStats } from '@/data/events'

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.unobserve(el) } },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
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

// Natural image heights for masonry visual rhythm (alternates tall/short)
const IMG_HEIGHTS = [400, 700, 450, 550, 700, 400, 500, 600]

export default function EventsMasonry() {
  const scrollToCTA = () =>
    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="events" className="events-section">
      {/* ── Header ── */}
      <div className="ev-hdr">
        <div>
          <Reveal><div className="sec-label">07 — Events &amp; Platform</div></Reveal>
          <Reveal delay={1}>
            <h2 className="sec-title">
              A Global<br />Platform for<br /><em>Every Stage</em>
            </h2>
          </Reveal>
          <Reveal delay={2}><div className="gline" /></Reveal>
          <Reveal delay={2}>
            <p className="ev-body">
              From intimate brand launches to 50,000-person concert weekends, The Dubai Mall
              provides a turnkey platform for world-class events. Our dedicated events
              infrastructure, combined with unmatched foot traffic, transforms every activation
              into a cultural moment.
            </p>
          </Reveal>
        </div>

        <div className="ev-stats">
          {eventStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i as 0 | 1 | 2 | 3}>
              <div className="ev-stat">
                <div className="ev-stat-val">{stat.value}</div>
                <div className="ev-stat-lbl">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ── Masonry grid ── */}
      <div className="masonry">
        {eventCards.map((card, i) => (
          <Reveal key={card.id} delay={(i % 4) as 0 | 1 | 2 | 3}>
            <div className="mason-item">
              <Image
                src={card.image}
                alt={card.alt}
                width={600}
                height={IMG_HEIGHTS[i] ?? 500}
                style={{ objectFit: 'cover', width: '100%', height: 'auto', display: 'block' }}
                loading="lazy"
                onError={(e) => { ;(e.target as HTMLImageElement).src = card.fallbackImage }}
              />
              <div className="mason-ov">
                <div className="mason-type">{card.type}</div>
                <div className="mason-name">{card.name}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* ── CTA ── */}
      <div className="ev-cta">
        <Reveal>
          <p className="ev-cta-txt">
            <strong>Your event.</strong> The world&apos;s most visited stage.
          </p>
          <button className="btn-gold" onClick={scrollToCTA}>
            Book Your Event
          </button>
        </Reveal>
      </div>
    </section>
  )
}
