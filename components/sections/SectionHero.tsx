'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export default function SectionHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaWrapRef = useRef<HTMLDivElement>(null)

  // Parallax — translate the media wrapper, not next/image directly
  useEffect(() => {
    const onScroll = () => {
      if (!mediaWrapRef.current) return
      mediaWrapRef.current.style.transform =
        `translateY(${window.scrollY * 0.25}px) scale(1.08)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Autoplay hero video
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.2 }
    )
    observer.observe(v)
    // Also attempt immediate play (muted autoplay is usually allowed)
    v.play().catch(() => {})
    return () => observer.disconnect()
  }, [])

  const scrollToWhy = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero-section">
      {/* Parallax media wrapper — both fallback image and video share the same transform */}
      <div
        ref={mediaWrapRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          transform: 'scale(1.08)',
          willChange: 'transform',
        }}
      >
        {/* Static fallback — visible until video loads */}
        <Image
          src="/images/asset-1-2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: 'cover',
            filter: 'brightness(0.35) saturate(0.7)',
            zIndex: 0,
          }}
          onError={(e) => {
            ;(e.target as HTMLImageElement).src =
              'https://picsum.photos/seed/hero-fallback-atrium-longexposure/1920/1080'
          }}
        />

        {/* Cinematic video — overlaid on top, hides fallback once loaded */}
        <video
          ref={videoRef}
          className="hero-video"
          id="heroVid"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/asset-1-2.jpg"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35) saturate(0.7)', zIndex: 1 }}
        >
          <source src="/videos/asset-1-1.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Gradient overlay */}
      <div className="hero-overlay" aria-hidden="true" />
      {/* Film grain */}
      <div className="hero-noise" aria-hidden="true" />

      {/* Copy */}
      <div className="hero-content">
        {/* <div className="hero-eyebrow">The Dubai Mall · Downtown Dubai · UAE</div> */}

        <h1 className="hero-title">
          The World&apos;s Most
          <br />
          <em>Visited</em> Destination
        </h1>

        <p className="hero-sub">Where global brands meet 100 million visitors a year</p>

        <a href="#why" className="hero-cta" onClick={scrollToWhy}>
          Explore the Opportunity
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <div className="scroll-bar" />
      </div>
    </section>
  )
}
