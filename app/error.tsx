'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Page error:', error)
  }, [error])

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontFamily: 'var(--font-body, sans-serif)',
        textAlign: 'center',
        padding: '40px',
      }}
    >
      <div
        style={{
          width: 60,
          height: 1,
          background: '#D4AF37',
          margin: '0 auto 32px',
        }}
      />
      <h2
        style={{
          fontFamily: 'var(--font-display, Georgia, serif)',
          fontSize: 'clamp(28px, 4vw, 48px)',
          fontWeight: 300,
          marginBottom: 16,
        }}
      >
        Something went <em style={{ color: '#D4AF37', fontStyle: 'italic' }}>wrong.</em>
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14, marginBottom: 40 }}>
        We could not process your request. Please try again or contact us directly.
      </p>
      <button
        onClick={reset}
        style={{
          padding: '14px 36px',
          background: '#D4AF37',
          color: '#000',
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Try Again
      </button>
      <div
        style={{
          width: 60,
          height: 1,
          background: '#D4AF37',
          margin: '40px auto 0',
        }}
      />
    </div>
  )
}
