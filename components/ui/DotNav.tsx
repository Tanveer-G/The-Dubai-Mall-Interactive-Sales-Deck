'use client'

import { useDotNav } from '@/hooks/useDotNav'

const LABELS = [
  'Opening',
  'Why This Property',
  'Retail',
  'Fashion Avenue',
  'Dining & Lifestyle',
  'Attractions',
  'Events & Platform',
  'Connect',
]

export default function DotNav() {
  const { activeIndex, scrollTo, trackHeight } = useDotNav()

  return (
    <nav className="dot-nav" aria-label="Section navigation">
      <div className="dn-line" />
      <div className="dn-track" style={{ height: trackHeight }} />
      {LABELS.map((label, i) => (
        <div
          key={label}
          className={`dn-item${activeIndex === i ? ' active' : ''}`}
          onClick={() => scrollTo(i)}
          role="button"
          tabIndex={0}
          aria-label={`Navigate to ${label}`}
          onKeyDown={(e) => e.key === 'Enter' && scrollTo(i)}
        >
          <div className="dn-dot" />
          <span className="dn-label">{label}</span>
        </div>
      ))}
    </nav>
  )
}
