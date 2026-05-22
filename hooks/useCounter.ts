// hooks/useCounter.ts
'use client'

import { useEffect, useRef, useState } from 'react'

interface CounterOptions {
  target: number
  duration?: number
  decimals?: boolean
  threshold?: number
}

export function useCounter({ target, duration = 2000, decimals = false, threshold = 0.4 }: CounterOptions) {
  const [value, setValue] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setValue(target)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          observer.unobserve(el)

          const startTime = performance.now()
          const step = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1)
            // Cubic ease-out
            const eased = 1 - Math.pow(1 - progress, 3)
            setValue(parseFloat((target * eased).toFixed(decimals ? 1 : 0)))
            if (progress < 1) requestAnimationFrame(step)
            else setValue(target)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, decimals, threshold, started])

  return { ref, value }
}
