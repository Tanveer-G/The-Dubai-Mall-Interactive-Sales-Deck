// hooks/useCarousel.ts
'use client'

import { useRef, useCallback } from 'react'

const CARD_WIDTH = 343

export function useCarousel() {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef({ active: false, startX: 0, scrollStart: 0, offset: 0 })

  const getMax = useCallback(() => {
    const el = scrollRef.current
    if (!el) return 0
    return el.scrollWidth - (el.parentElement?.offsetWidth ?? 0)
  }, [])

  const setOffset = useCallback((val: number) => {
    const el = scrollRef.current
    if (!el) return
    const clamped = Math.max(0, Math.min(val, getMax()))
    dragRef.current.offset = clamped
    el.style.transform = `translateX(-${clamped}px)`
  }, [getMax])

  const scrollLeft = useCallback(() => {
    setOffset(dragRef.current.offset - CARD_WIDTH * 2)
  }, [setOffset])

  const scrollRight = useCallback(() => {
    setOffset(dragRef.current.offset + CARD_WIDTH * 2)
  }, [setOffset])

  // Mouse drag handlers
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    const el = scrollRef.current
    if (!el) return
    dragRef.current = { active: true, startX: e.pageX, scrollStart: dragRef.current.offset, offset: dragRef.current.offset }
    el.style.transition = 'none'
  }, [])

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragRef.current.active) return
    const delta = dragRef.current.startX - e.pageX
    setOffset(dragRef.current.scrollStart + delta)
  }, [setOffset])

  const onMouseUp = useCallback(() => {
    dragRef.current.active = false
    const el = scrollRef.current
    if (el) el.style.transition = 'transform 0.5s cubic-bezier(0.25,0.1,0.25,1)'
  }, [])

  // Touch handlers
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    dragRef.current.startX = e.touches[0].pageX
    dragRef.current.scrollStart = dragRef.current.offset
  }, [])

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    const delta = dragRef.current.startX - e.touches[0].pageX
    setOffset(dragRef.current.scrollStart + delta)
  }, [setOffset])

  return {
    scrollRef,
    scrollLeft,
    scrollRight,
    dragHandlers: {
      onMouseDown,
      onMouseMove,
      onMouseUp,
      onMouseLeave: onMouseUp,
      onTouchStart,
      onTouchMove,
    },
  }
}
