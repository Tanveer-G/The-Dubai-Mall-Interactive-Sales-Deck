'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import { whyStats, whyTags } from '@/data/sections'

/* ── Generic reveal wrapper ── */
function Reveal({
  children,
  delay = 0,
  tag: Tag = 'div',
}: {
  children: React.ReactNode
  delay?: 0 | 1 | 2 | 3 | 4
  tag?: keyof React.JSX.IntrinsicElements
}) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.unobserve(el) } },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    // @ts-expect-error generic tag
    <Tag ref={ref} className={`reveal${visible ? ' visible' : ''}${delay ? ` d${delay}` : ''}`}>
      {children}
    </Tag>
  )
}

/* ── Animated counter ── */
function Counter({ target, suffix, decimals }: { target: number; suffix: string; decimals: boolean }) {
  const [val, setVal] = useState(0)
  const startedRef = useRef(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVal(target); return }

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || startedRef.current) return
      startedRef.current = true
      io.unobserve(el)
      const t0 = performance.now()
      const tick = (now: number) => {
        const p = Math.min((now - t0) / 2000, 1)
        const ease = 1 - Math.pow(1 - p, 3)
        setVal(decimals ? Math.round(target * ease * 10) / 10 : Math.floor(target * ease))
        if (p < 1) requestAnimationFrame(tick)
        else setVal(target)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [target, decimals])

  return (
    <span ref={ref}>
      {decimals ? val.toFixed(1) : val.toLocaleString()}
    </span>
  )
}

export default function SectionWhy() {
  const colRef = useRef<HTMLDivElement>(null)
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
    <section id="why" className="why-section">

      {/* ── Image / Video column ── */}
      <div className="why-img-col" ref={colRef}>
        {/* Looping video (fades in once loaded via vloaded class) */}
        <video
          ref={videoRef}
          className="why-video-bg"
          muted loop playsInline preload="metadata"
          aria-hidden="true"
          onCanPlay={() => colRef.current?.classList.add('vloaded')}
        >
          <source src="/videos/asset-2-1v.mp4" type="video/mp4" />
        </video>

        {/* Still image — fades when video loads */}
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <Image
            className="still"
            src="/images/asset-2-1.jpg"
            alt="Fashion Avenue luxury wing — marble corridor at dawn"
            fill
            sizes="50vw"
            style={{ objectFit: 'cover' }}
            loading="lazy"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src =
                'https://picsum.photos/seed/fashion-avenue-corridor-marble-dawn/800/1000'
            }}
          />
        </div>

        <div className="why-img-overlay" aria-hidden="true" />
        <div className="why-img-label">Downtown Dubai, UAE</div>
      </div>

      {/* ── Content column ── */}
      <div className="why-content">
        <Reveal>
          <div className="sec-label">02 — Why This Property</div>
          <h2 className="sec-title">
            Unrivalled<br />Scale &amp;<br /><em>Reach</em>
          </h2>
        </Reveal>

        <Reveal delay={1}>
          <div className="gline" />
          <p className="sec-body">
            Located at the base of the Burj Khalifa in the heart of Downtown Dubai, The Dubai Mall
            is the world&apos;s most visited retail destination — a city within a city drawing
            visitors from across the GCC, South Asia, Europe, and beyond, year-round.
          </p>
        </Reveal>

        <Reveal delay={2}>
          <div className="counters">
            {whyStats.map((s) => (
              <div key={s.label}>
                <div className="counter-val">
                  <Counter target={s.value} suffix={s.suffix} decimals={s.decimals} />
                  <span className="counter-suf">{s.suffix}</span>
                </div>
                <div className="counter-lbl">
                  {s.label.split('\n').map((line, i, arr) => (
                    <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={4}>
          <div className="why-tags">
            {whyTags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
