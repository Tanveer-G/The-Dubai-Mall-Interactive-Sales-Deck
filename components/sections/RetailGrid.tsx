'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { tenants, growthBars } from '@/data/tenants'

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

function GrowthChart() {
  const [on, setOn] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setOn(true); io.unobserve(el) } },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Reveal>
      <div className="gchart" ref={ref}>
        <div className="gchart-title">Retail Sales Index — 2020 to 2025 (Indexed to 100)</div>
        <div className="cbars xl:gap-16!" id="growthChart">
          {growthBars.map(({ year, height }, i) => (
            <div key={year} className="cbar-wrap">
              <div
                className={`cbar${on ? ' on' : ''}`}
                style={{ '--h': height, transitionDelay: on ? `${i * 120}ms` : '0ms' } as React.CSSProperties}
              />
              <div className="cyr">{year}</div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export default function RetailGrid() {
  return (
    <section id="retail" className="retail-section">
      {/* Header */}
      <div className="retail-hdr">
        <div>
          <Reveal><div className="sec-label">03 — Retail Experience</div></Reveal>
          <Reveal delay={1}>
            <h2 className="sec-title">Anchor<br />Tenants &amp;<br /><em>Growth</em></h2>
          </Reveal>
          <Reveal delay={2}><div className="gline" /></Reveal>
        </div>
        <Reveal delay={2}>
          <p className="retail-hdr-r">
            From global luxury flagships to cutting-edge concept stores, The Dubai Mall sets
            the standard for retail excellence in the region and beyond.
          </p>
        </Reveal>
      </div>

      {/* Tenant cards */}
      <div className="tgrid">
        {tenants.map((tenant, i) => (
          <Reveal key={tenant.id} delay={(i % 3) as 0 | 1 | 2}>
            {/* position:relative required for next/image fill */}
            <div className="tcard" style={{ position: 'relative' }}>
              <Image
                src={tenant.image}
                alt={tenant.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 280px"
                style={{ objectFit: 'cover' }}
                loading="lazy"
                onError={(e) => { ;(e.target as HTMLImageElement).src = tenant.fallbackImage }}
              />
              <div className="tcard-body">
                <div className="tcard-brand">{tenant.category}</div>
                <div className="tcard-name">{tenant.name}</div>
                <div className="tcard-stats">
                  <div><div className="sml">Area</div><div className="smv">{tenant.stats.area}</div></div>
                  <div><div className="sml">YoY Growth</div><div className="smv">{tenant.stats.growth}</div></div>
                  <div><div className="sml">{tenant.stats.metricLabel}</div><div className="smv">{tenant.stats.metric}</div></div>
                  <div><div className="sml">{tenant.stats.scoreLabel}</div><div className="smv">{tenant.stats.score}</div></div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <GrowthChart />
    </section>
  )
}
