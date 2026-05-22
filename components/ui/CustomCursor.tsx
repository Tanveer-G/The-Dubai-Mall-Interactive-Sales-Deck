'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      posRef.current.mx = e.clientX
      posRef.current.my = e.clientY
    }

    const loop = () => {
      const { mx, my, rx, ry } = posRef.current
      const dot = dotRef.current
      const ring = ringRef.current

      if (dot) {
        dot.style.left = `${mx}px`
        dot.style.top = `${my}px`
      }

      const newRx = rx + (mx - rx) * 0.12
      const newRy = ry + (my - ry) * 0.12
      posRef.current.rx = newRx
      posRef.current.ry = newRy

      if (ring) {
        ring.style.left = `${newRx}px`
        ring.style.top = `${newRy}px`
      }

      rafRef.current = requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  )
}
