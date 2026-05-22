'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useModal } from '@/context/ModalContext'
import { venues } from '@/data/venues'
import type { VenueCard } from '@/types'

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

function VenueItem({ venue, delay }: { venue: VenueCard; delay: number }) {
  const { openLightbox } = useModal()
  return (
    <Reveal delay={delay}>
      {/* position:relative required for next/image fill */}
      <div
        className="vcard"
        style={{ position: 'relative' }}
        onClick={() => openLightbox(venue)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && openLightbox(venue)}
        aria-label={`View details for ${venue.name}`}
      >
        <Image
          src={venue.cardImage}
          alt={venue.cardAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{ objectFit: 'cover' }}
          loading="lazy"
          onError={(e) => { ;(e.target as HTMLImageElement).src = venue.cardImageFallback }}
        />
        <div className="vcard-body">
          {/* <div className="vcard-icon">{venue.icon}</div> */}
          <div className="vcard-name">{venue.name}</div>
          <div className="vcard-sub">{venue.sub}</div>
          <div className="vcard-detail">{venue.detail}</div>
          <button className="vcard-btn" tabIndex={-1} aria-hidden="true">Venue Specs →</button>
        </div>
      </div>
    </Reveal>
  )
}

export default function AttractionsGrid() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() },
      { threshold: 0.2 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section id="attractions" className="attractions-section">
      {/* Background video */}
      <video
        ref={videoRef}
        className="attr-video"
        id="attrVid"
        muted loop playsInline preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/asset-6-1.mp4" type="video/mp4" />
      </video>
      <div className="attr-overlay" aria-hidden="true" />

      <div className="attr-inner">
        <Reveal>
          <h2 className="attr-hl">
            More than a mall.<br /><em>A global stage.</em>
          </h2>
        </Reveal>

        <div className="vgrid">
          {venues.map((venue, i) => (
            <VenueItem key={venue.id} venue={venue} delay={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
