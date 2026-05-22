'use client'

import { useState, useEffect, useCallback } from 'react'
import { mobileNavLinks } from '@/data/navigation'

export default function MobileDrawer() {
  const [open, setOpen] = useState(false)

  const close = useCallback(() => {
    setOpen(false)
    document.body.style.overflow = ''
    // Notify Navbar so its icon/label stays in sync
    window.dispatchEvent(new CustomEvent('mobile-menu-state', { detail: { open: false } }))
  }, [])

  // Listen for Navbar toggle events
  useEffect(() => {
    const handler = (e: Event) => {
      const { open: next } = (e as CustomEvent<{ open: boolean }>).detail
      setOpen(next)
      document.body.style.overflow = next ? 'hidden' : ''
    }
    window.addEventListener('toggle-mobile-menu', handler)
    return () => window.removeEventListener('toggle-mobile-menu', handler)
  }, [])

  // ESC key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) close() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, close])

  const scrollTo = (href: string) => {
    close()
    const id = href.replace('#', '')
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 320)
  }

  return (
    <>
      {/* Scrim */}
      <div
        className={`scrim${open ? ' open' : ''}`}
        id="scrim"
        onClick={close}
        aria-hidden="true"
      />

      {/* Slide-in drawer */}
      <nav
        className={`mobile-menu ${open ? ' open' : ''}`}
        id="mobileMenu"
        aria-label="Main navigation"
        aria-hidden={!open}
      >
        <ul className="mm-nav" role="list" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {mobileNavLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: 'auto' }}>
          <div
            style={{
              width: 40,
              height: 1,
              background: '#D4AF37',
              marginBottom: 20,
            }}
          />
          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.62)',
              marginBottom: 16,
              fontFamily: 'var(--font-body)',
            }}
          >
            Commercial Enquiries
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 15,
              fontStyle: 'italic',
              color: 'rgba(255,255,255,0.62)',
            }}
          >
            One address. 100 million stories.
          </div>
        </div>
      </nav>
    </>
  )
}
