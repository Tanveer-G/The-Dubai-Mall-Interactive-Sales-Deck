// hooks/useDotNav.ts
'use client'

import { useEffect, useState } from 'react'

const SECTIONS = ['hero', 'why', 'retail', 'luxury', 'dining', 'attractions', 'events', 'cta']

export function useDotNav() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = SECTIONS.indexOf(entry.target.id)
            if (idx >= 0) setActiveIndex(idx)
          }
        })
      },
      { threshold: 0.3 }
    )

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (index: number) => {
    document.getElementById(SECTIONS[index])?.scrollIntoView({ behavior: 'smooth' })
  }

  const trackHeight = `${(activeIndex / (SECTIONS.length - 1)) * 100}%`

  return { sections: SECTIONS, activeIndex, scrollTo, trackHeight }
}
