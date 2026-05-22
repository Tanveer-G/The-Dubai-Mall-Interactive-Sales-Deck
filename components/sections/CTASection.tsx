'use client'

import { useActionState, useRef, useState, useEffect } from 'react'
import { useFormStatus } from 'react-dom'
import Image from 'next/image'
import { submitLeasingInquiry, submitSponsorshipInquiry } from '@/app/actions/submitForm'
import type { FormResponse } from '@/types'

const INITIAL: FormResponse = { success: false }

/* ── Submit button that reads useFormStatus ── */
function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return (
    <button
      className="btn-gold"
      type="submit"
      disabled={pending}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
    >
      {pending && (
        <span
          className="spinner"
          aria-hidden="true"
          style={{
            width: 14, height: 14,
            border: '2px solid rgba(0,0,0,0.3)',
            borderTopColor: '#000',
            borderRadius: '50%',
            display: 'inline-block',
            animation: 'spin 0.7s linear infinite',
          }}
        />
      )}
      {pending ? 'Sending…' : label}
    </button>
  )
}

/* ── Shared form field components ── */
function Field({ label, id, name, type = 'text', placeholder, autoComplete }: {
  label: string; id: string; name: string; type?: string; placeholder?: string; autoComplete?: string
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      <input
        className="form-input" type={type} id={id} name={name}
        placeholder={placeholder} autoComplete={autoComplete} required={type !== 'hidden'}
      />
    </div>
  )
}

function SelectField({ label, id, name, options }: {
  label: string; id: string; name: string; options: string[]
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      <select className="form-select" id={id} name={name}>
        <option value="">Select…</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}

function TextareaField({ label, id, name, placeholder }: {
  label: string; id: string; name: string; placeholder?: string
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>{label}</label>
      <textarea className="form-textarea" id={id} name={name} placeholder={placeholder} />
    </div>
  )
}

/* ── Reveal ── */
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.unobserve(el) } },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal${visible ? ' visible' : ''}${delay ? ` d${delay}` : ''}`}>
      {children}
    </div>
  )
}

/* ── Leasing form ── */
function LeasingForm() {
  const [state, action] = useActionState(submitLeasingInquiry, INITIAL)

  if (state.success) {
    return (
      <div className="form-success show">
        <div className="form-success-icon">✦</div>
        <h3>Received.</h3>
        <p>Our leasing team will reach out within 24 hours.</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate>
      <Reveal delay={1}><Field label="Full Name" id="l-name" name="name" placeholder="Your Name" autoComplete="name" /></Reveal>
      <Reveal delay={2}><Field label="Email Address" id="l-email" name="email" type="email" placeholder="you@brand.com" autoComplete="email" /></Reveal>
      <Reveal delay={2}>
        <SelectField
          label="Opportunity Type" id="l-type" name="type"
          options={['Luxury Flagship', 'Mid-Tier Retail', 'F&B Outlet', 'Pop-Up / Short Term']}
        />
      </Reveal>
      <Reveal delay={3}>
        <TextareaField label="Message" id="l-message" name="message" placeholder="Tell us about your brand and requirements…" />
      </Reveal>

      {state.errors?.name   && <p className="form-error">{state.errors.name}</p>}
      {state.errors?.email  && <p className="form-error">{state.errors.email}</p>}
      {state.errors?.general && <p className="form-error" style={{ marginBottom: 12 }}>{state.errors.general}</p>}

      <Reveal delay={3}><SubmitButton label="Submit Inquiry" /></Reveal>
    </form>
  )
}

/* ── Sponsorship form ── */
function SponsorshipForm() {
  const [state, action] = useActionState(submitSponsorshipInquiry, INITIAL)

  if (state.success) {
    return (
      <div className="form-success show">
        <div className="form-success-icon">✦</div>
        <h3>Received.</h3>
        <p>Our partnerships team will be in touch within 24 hours.</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate>
      <Reveal delay={1}><Field label="Full Name" id="s-name" name="name" placeholder="Your Name" autoComplete="name" /></Reveal>
      <Reveal delay={2}><Field label="Email Address" id="s-email" name="email" type="email" placeholder="you@agency.com" autoComplete="email" /></Reveal>
      <Reveal delay={2}>
        <SelectField
          label="Opportunity Type" id="s-type" name="type"
          options={['Brand Sponsorship', 'Event Booking', 'Corporate Activation', 'Media Partnership']}
        />
      </Reveal>
      <Reveal delay={3}>
        <TextareaField label="Message" id="s-message" name="message" placeholder="Describe your vision or event concept…" />
      </Reveal>

      {state.errors?.name    && <p className="form-error">{state.errors.name}</p>}
      {state.errors?.email   && <p className="form-error">{state.errors.email}</p>}
      {state.errors?.general && <p className="form-error" style={{ marginBottom: 12 }}>{state.errors.general}</p>}

      <Reveal delay={3}><SubmitButton label="Submit Inquiry" /></Reveal>
    </form>
  )
}

/* ── Section ── */
export default function CTASection() {
  return (
    <section id="cta" className="cta-section">
      {/* Textured background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
        <Image
          src="/images/asset-8-1.jpg"
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          aria-hidden
          style={{ objectFit: 'cover', filter: 'brightness(0.2) saturate(0) contrast(1)' }}
          onError={(e) => {
            ;(e.target as HTMLImageElement).src =
              'https://picsum.photos/seed/black-brushed-steel-raking/1920/1080'
          }}
        />
      </div>

      {/* All content sits above the bg */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Reveal>
          <h2 className="cta-hl">
            Secure Your Place<br />in the World&apos;s Most<br /><em>Visited</em> Destination
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="cta-sub">Our leasing and partnerships team responds within 24 hours.</p>
        </Reveal>

        <div className="cta-grid">
          {/* Leasing */}
          <div>
            <Reveal><div className="cta-form-title">Leasing Inquiry</div></Reveal>
            <Reveal delay={1}><div className="cta-form-sub">Retail · Luxury · F&amp;B · Pop-Up</div></Reveal>
            <LeasingForm />
          </div>

          <div className="cta-divider" aria-hidden="true" />

          {/* Sponsorship */}
          <div>
            <Reveal><div className="cta-form-title">Sponsorship &amp; Events</div></Reveal>
            <Reveal delay={1}><div className="cta-form-sub">Partnerships · Activations · Bookings</div></Reveal>
            <SponsorshipForm />
          </div>
        </div>

        {/* Closing */}
        <div className="cta-closing">
          <Reveal>
            <p className="cta-closing-line">
              One address. <strong>100 million stories.</strong>
            </p>
            <div className="cta-mark" />
            <p style={{
              fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase',
              color: 'var(--color-muted)', marginTop: 32,
            }}>
              The Dubai Mall · Emaar Properties · Downtown Dubai
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
