'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { useModal } from '@/context/ModalContext'
import { leasingTiers } from '@/data/sections'

export default function Modal() {
  const { leasingOpen, closeLeasing } = useModal()

  // ESC key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLeasing() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [closeLeasing])

  const scrollToCTA = () => {
    closeLeasing()
    setTimeout(() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' }), 400)
  }

  return (
    <div
      className={`modal-overlay${leasingOpen ? ' open' : ''}`}
      id="leasingModal"
      role="dialog"
      aria-modal="true"
      aria-label="Fashion Avenue leasing tiers"
      onClick={(e) => { if (e.target === e.currentTarget) closeLeasing() }}
    >
      <div className="modal-box">
        <button className="modal-close" onClick={closeLeasing} aria-label="Close">✕</button>

        <Image
          className="modal-hdr-img"
          src="/images/asset-4-2.jpg"
          alt="Extreme close-up Calacatta marble black granite flooring Fashion Avenue raking light texture"
          width={880}
          height={200}
          style={{ objectFit: 'cover', filter: 'brightness(0.5) saturate(0.4)' }}
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://picsum.photos/seed/calacatta-marble-granite-detail/860/320'
          }}
        />

        <div className="modal-body">
          <div className="modal-sub">Fashion Avenue · Leasing Programme</div>
          <h2 className="modal-title">Choose Your Tier</h2>
          <div className="gline" />
          <p style={{ fontSize: 13, color: 'var(--color-muted)', marginBottom: 40, lineHeight: 1.9 }}>
            Our leasing team works with brands across all scales — from world-renowned luxury houses
            to emerging concept stores. Each tier is tailored to maximise visibility, foot-traffic
            conversion, and brand equity.
          </p>

          <div className="tiers">
            {leasingTiers.map((tier) => (
              <div key={tier.name} className={`tier${tier.featured ? ' feat' : ''}`}>
                <div className="tier-name">{tier.name}</div>
                <div className="tier-price">{tier.price}</div>
                <span className="tier-unit">{tier.unit}</span>
                <ul className="tier-feats">
                  {tier.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <button className="btn-gold" onClick={scrollToCTA}>
              Enquire Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
