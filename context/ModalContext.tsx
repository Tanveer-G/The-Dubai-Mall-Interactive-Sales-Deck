'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { VenueCard } from '@/types'

interface ModalContextValue {
  // Leasing modal
  leasingOpen: boolean
  openLeasing: () => void
  closeLeasing: () => void

  // Lightbox
  lightboxOpen: boolean
  lightboxVenue: VenueCard | null
  openLightbox: (venue: VenueCard) => void
  closeLightbox: () => void
}

const ModalContext = createContext<ModalContextValue | null>(null)

export function ModalProvider({ children }: { children: ReactNode }) {
  const [leasingOpen, setLeasingOpen] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxVenue, setLightboxVenue] = useState<VenueCard | null>(null)

  const openLeasing = useCallback(() => {
    setLeasingOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeLeasing = useCallback(() => {
    setLeasingOpen(false)
    document.body.style.overflow = ''
  }, [])

  const openLightbox = useCallback((venue: VenueCard) => {
    setLightboxVenue(venue)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
    document.body.style.overflow = ''
    // Delay clearing venue so exit animation completes
    setTimeout(() => setLightboxVenue(null), 500)
  }, [])

  return (
    <ModalContext.Provider
      value={{
        leasingOpen,
        openLeasing,
        closeLeasing,
        lightboxOpen,
        lightboxVenue,
        openLightbox,
        closeLightbox,
      }}
    >
      {children}
    </ModalContext.Provider>
  )
}

export function useModal(): ModalContextValue {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModal must be used within ModalProvider')
  return ctx
}
