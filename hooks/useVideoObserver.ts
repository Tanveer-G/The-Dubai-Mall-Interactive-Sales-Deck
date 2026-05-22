// hooks/useVideoObserver.ts
'use client'

import { useEffect, useRef } from 'react'

/**
 * Watches multiple video refs. Only the video intersecting the viewport
 * at >20% plays; all others pause.
 */
export function useVideoObserver(ids: string[]) {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Autoplay blocked — silently ignore
            })
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.2 }
    )

    const observer = observerRef.current
    ids.forEach((id) => {
      const el = document.getElementById(id) as HTMLVideoElement | null
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [ids])
}

/**
 * Single video ref variant — used inside individual components.
 */
export function useSingleVideoObserver(threshold = 0.2) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return videoRef
}
