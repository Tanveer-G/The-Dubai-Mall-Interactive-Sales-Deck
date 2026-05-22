'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { useModal } from '@/context/ModalContext'

export default function Lightbox() {
  const { lightboxOpen, lightboxVenue, closeLightbox } = useModal()

  // ESC key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [closeLightbox])

  const scrollToCTA = () => {
    closeLightbox()
    setTimeout(() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' }), 500)
  }

  return (
    <div
      className={`lb-overlay${lightboxOpen ? ' open' : ''}`}
      id="lbOv"
      onClick={(e) => { if (e.target === e.currentTarget) closeLightbox() }}
      aria-hidden={!lightboxOpen}
    >
      <div className="lb-box" role="dialog" aria-modal="true" aria-label={lightboxVenue?.name}>
        <button className="lb-close" onClick={closeLightbox} aria-label="Close venue details">✕</button>

        {lightboxVenue && (
          <>
            <Image
              id="lbImg"
              src={lightboxVenue.lightboxImage}
              alt={lightboxVenue.name}
              width={700}
              height={300}
              className="lb-img"
              onError={(e) => {
                (e.target as HTMLImageElement).src = lightboxVenue.lightboxImageFallback
              }}
            />

            <div className="lb-body">
              <h3 className="lb-title">{lightboxVenue.name}</h3>
              <span className="lb-badge">{lightboxVenue.badge}</span>

              <div className="lb-specs">
                <div>
                  <div className="spec-val">{lightboxVenue.cap}</div>
                  <div className="spec-lbl">{lightboxVenue.capLabel}</div>
                </div>
                <div>
                  <div className="spec-val">{lightboxVenue.area}</div>
                  <div className="spec-lbl">{lightboxVenue.areaLabel}</div>
                </div>
                <div>
                  <div className="spec-val">{lightboxVenue.visitors}</div>
                  <div className="spec-lbl">{lightboxVenue.visitorsLabel}</div>
                </div>
              </div>

              <p className="lb-desc">{lightboxVenue.description}</p>

              <div style={{ marginTop: 28 }}>
                <button className="btn-gold" onClick={scrollToCTA}>
                  Book This Venue
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
