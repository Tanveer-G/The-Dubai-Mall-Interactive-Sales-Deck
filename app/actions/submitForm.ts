'use server'
// app/actions/submitForm.ts

import type { FormResponse } from '@/types'

/* ─── Env ─── */
const API_KEY      = () => process.env.BREVO_API_KEY      ?? ''
const SENDER_NAME  = () => process.env.SENDER_NAME        ?? 'The Dubai Mall'
const SENDER_EMAIL = () => process.env.SENDER_EMAIL       ?? 'noreply@thedubaimall.com'
const NOTIFY_EMAIL = () => process.env.NOTIFY_EMAIL       ?? 'leasing@thedubaimall.com'
const LEASING_LIST = () => parseInt(process.env.BREVO_LEASING_LIST_ID ?? '1', 10)
const EVENTS_LIST  = () => parseInt(process.env.BREVO_EVENTS_LIST_ID  ?? '2', 10)

/* ─── Validation ─── */
interface Payload { name: string; email: string; type: string; message: string }

function validate(p: Payload): FormResponse | null {
  const errors: Record<string, string> = {}
  if (!p.name?.trim())  errors.name  = 'Name is required'
  if (!p.email?.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email))
    errors.email = 'Enter a valid email address'
  return Object.keys(errors).length ? { success: false, errors } : null
}

/* ─── Brevo: add contact to list ─── */
async function addContact(email: string, name: string, listId: number): Promise<void> {
  if (!API_KEY()) return
  await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'api-key': API_KEY() },
    body: JSON.stringify({
      email,
      attributes: {
        FIRSTNAME: name.split(' ')[0],
        LASTNAME:  name.split(' ').slice(1).join(' '),
      },
      listIds: [listId],
      updateEnabled: true,
    }),
  }).catch(() => {})
}

/* ─── Brevo: send inline HTML email (no template needed) ─── */
async function sendEmail(opts: {
  to:      { email: string; name: string }[]
  replyTo?: { email: string; name: string }
  subject: string
  html:    string
}): Promise<boolean> {
  if (!API_KEY()) return false
  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-key': API_KEY() },
      body: JSON.stringify({
        sender:    { name: SENDER_NAME(), email: SENDER_EMAIL() },
        to:        opts.to,
        replyTo:   opts.replyTo,
        subject:   opts.subject,
        htmlContent: opts.html,
      }),
    })
    return res.ok
  } catch {
    return false
  }
}

/* ══════════════════════════════════════════════════════════════════
   EMAIL TEMPLATES
   Table-based, inline-CSS — renders correctly across all clients.
══════════════════════════════════════════════════════════════════ */

/** Internal notification — sent to your team */
function notificationEmail(p: Payload, formType: 'Leasing' | 'Sponsorship & Events'): string {
  const now = new Date().toLocaleString('en-GB', {
    timeZone: 'Asia/Dubai',
    dateStyle: 'full',
    timeStyle: 'short',
  })
  return /* html */`
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#111111;border:1px solid #2a2a2a;max-width:600px;width:100%;">

        <!-- Gold top bar -->
        <tr><td style="background:#D4AF37;height:3px;font-size:0;">&nbsp;</td></tr>

        <!-- Header -->
        <tr>
          <td style="padding:40px 48px 32px;border-bottom:1px solid #1f1f1f;">
            <p style="margin:0 0 12px;font-size:10px;letter-spacing:0.35em;text-transform:uppercase;color:#D4AF37;">
              The Dubai Mall · Commercial Enquiries
            </p>
            <h1 style="margin:0;font-size:26px;font-weight:300;color:#ffffff;letter-spacing:0.02em;line-height:1.2;">
              New ${formType} Enquiry
            </h1>
            <p style="margin:10px 0 0;font-size:12px;color:rgba(255,255,255,0.45);letter-spacing:0.05em;">
              Received ${now} (Dubai Time)
            </p>
          </td>
        </tr>

        <!-- Details -->
        <tr>
          <td style="padding:32px 48px;">
            <table width="100%" cellpadding="0" cellspacing="0">

              <tr>
                <td style="padding:0 0 20px;">
                  <p style="margin:0 0 6px;font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:#D4AF37;">Name</p>
                  <p style="margin:0;font-size:16px;color:#ffffff;font-weight:300;">${escHtml(p.name)}</p>
                </td>
              </tr>

              <tr>
                <td style="padding:0 0 20px;border-top:1px solid #1f1f1f;padding-top:20px;">
                  <p style="margin:0 0 6px;font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:#D4AF37;">Email</p>
                  <p style="margin:0;font-size:16px;">
                    <a href="mailto:${escHtml(p.email)}" style="color:#D4AF37;text-decoration:none;">${escHtml(p.email)}</a>
                  </p>
                </td>
              </tr>

              ${p.type ? `
              <tr>
                <td style="padding:0 0 20px;border-top:1px solid #1f1f1f;padding-top:20px;">
                  <p style="margin:0 0 6px;font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:#D4AF37;">Opportunity Type</p>
                  <p style="margin:0;font-size:16px;color:#ffffff;font-weight:300;">${escHtml(p.type)}</p>
                </td>
              </tr>` : ''}

              ${p.message ? `
              <tr>
                <td style="padding:0;border-top:1px solid #1f1f1f;padding-top:20px;">
                  <p style="margin:0 0 10px;font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:#D4AF37;">Message</p>
                  <p style="margin:0;font-size:14px;color:rgba(255,255,255,0.75);line-height:1.8;white-space:pre-wrap;background:#0a0a0a;padding:16px;border-left:2px solid #D4AF37;">${escHtml(p.message)}</p>
                </td>
              </tr>` : ''}

            </table>
          </td>
        </tr>

        <!-- CTA -->
        <tr>
          <td style="padding:0 48px 40px;">
            <a href="mailto:${escHtml(p.email)}?subject=Re: Your ${formType} Enquiry — The Dubai Mall"
               style="display:inline-block;background:#D4AF37;color:#000000;font-size:10px;font-weight:600;letter-spacing:0.28em;text-transform:uppercase;padding:14px 32px;text-decoration:none;">
              Reply to ${escHtml(p.name.split(' ')[0])}
            </a>
          </td>
        </tr>

        <!-- Gold bottom bar -->
        <tr><td style="background:#D4AF37;height:1px;font-size:0;">&nbsp;</td></tr>

        <!-- Footer -->
        <tr>
          <td style="padding:20px 48px;text-align:center;">
            <p style="margin:0;font-size:9px;letter-spacing:0.25em;text-transform:uppercase;color:rgba(255,255,255,0.3);">
              The Dubai Mall · Emaar Properties · Downtown Dubai
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`
}

/** Auto-reply confirmation — sent to the prospect */
function confirmationEmail(p: Payload, formType: 'Leasing' | 'Sponsorship & Events'): string {
  const isLeasing = formType === 'Leasing'
  return /* html */`
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#111111;border:1px solid #2a2a2a;max-width:600px;width:100%;">

        <!-- Gold top bar -->
        <tr><td style="background:#D4AF37;height:3px;font-size:0;">&nbsp;</td></tr>

        <!-- Wordmark -->
        <tr>
          <td style="padding:40px 48px 24px;text-align:center;border-bottom:1px solid #1f1f1f;">
            <p style="margin:0 0 8px;font-size:9px;letter-spacing:0.5em;text-transform:uppercase;color:rgba(255,255,255,0.35);">
              Downtown Dubai
            </p>
            <h1 style="margin:0;font-size:22px;font-weight:300;color:#D4AF37;letter-spacing:0.22em;text-transform:uppercase;">
              The Dubai Mall
            </h1>
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;">
              <tr>
                <td style="border-top:1px solid #D4AF37;opacity:0.3;">&nbsp;</td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Hero message -->
        <tr>
          <td style="padding:40px 48px 32px;text-align:center;border-bottom:1px solid #1f1f1f;">
            <p style="margin:0 0 16px;font-size:10px;letter-spacing:0.35em;text-transform:uppercase;color:#D4AF37;">
              ${isLeasing ? 'Commercial Leasing' : 'Partnerships & Events'}
            </p>
            <h2 style="margin:0 0 20px;font-size:28px;font-weight:300;color:#ffffff;line-height:1.3;">
              Thank you,&nbsp;${escHtml(p.name.split(' ')[0])}.
            </h2>
            <p style="margin:0;font-size:15px;color:rgba(255,255,255,0.65);line-height:1.8;max-width:420px;margin-left:auto;margin-right:auto;">
              ${isLeasing
                ? 'Your leasing enquiry has been received. Our commercial team will review your requirements and be in touch within <strong style="color:#ffffff;font-weight:400;">24 hours</strong>.'
                : 'Your partnership enquiry has been received. Our events and brand partnerships team will review your proposal and be in touch within <strong style="color:#ffffff;font-weight:400;">24 hours</strong>.'}
            </p>
          </td>
        </tr>

        <!-- Summary of what they sent -->
        <tr>
          <td style="padding:32px 48px;border-bottom:1px solid #1f1f1f;">
            <p style="margin:0 0 20px;font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:rgba(255,255,255,0.4);">
              Your enquiry summary
            </p>
            ${p.type ? `
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
              <tr>
                <td style="width:120px;font-size:11px;color:rgba(255,255,255,0.4);letter-spacing:0.1em;text-transform:uppercase;padding:8px 0;vertical-align:top;">Type</td>
                <td style="font-size:13px;color:rgba(255,255,255,0.85);padding:8px 0;">${escHtml(p.type)}</td>
              </tr>
            </table>` : ''}
            ${p.message ? `
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="width:120px;font-size:11px;color:rgba(255,255,255,0.4);letter-spacing:0.1em;text-transform:uppercase;padding:8px 0;vertical-align:top;">Message</td>
                <td style="font-size:13px;color:rgba(255,255,255,0.7);padding:8px 0;line-height:1.7;">${escHtml(p.message)}</td>
              </tr>
            </table>` : ''}
          </td>
        </tr>

        <!-- What happens next -->
        <tr>
          <td style="padding:32px 48px;border-bottom:1px solid #1f1f1f;">
            <p style="margin:0 0 20px;font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:rgba(255,255,255,0.4);">
              What happens next
            </p>
            <table width="100%" cellpadding="0" cellspacing="0">
              ${[
                isLeasing
                  ? ['01', 'Our leasing team reviews your brand profile and space requirements.']
                  : ['01', 'Our partnerships team reviews your event concept and objectives.'],
                isLeasing
                  ? ['02', 'We prepare a tailored unit shortlist and commercial proposal.']
                  : ['02', 'We identify the best venue, dates, and activation format for your goals.'],
                ['03', 'A dedicated account manager reaches out to schedule an introduction call.'],
              ].map(([n, text]) => `
              <tr>
                <td style="vertical-align:top;padding:0 0 16px;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="width:32px;vertical-align:top;">
                        <span style="font-size:10px;color:#D4AF37;letter-spacing:0.15em;">${n}</span>
                      </td>
                      <td style="font-size:13px;color:rgba(255,255,255,0.65);line-height:1.7;">${text}</td>
                    </tr>
                  </table>
                </td>
              </tr>`).join('')}
            </table>
          </td>
        </tr>

        <!-- Direct contact fallback -->
        <tr>
          <td style="padding:28px 48px 40px;text-align:center;">
            <p style="margin:0 0 6px;font-size:11px;color:rgba(255,255,255,0.4);">
              Need an immediate response?
            </p>
            <a href="mailto:${escHtml(NOTIFY_EMAIL())}"
               style="font-size:13px;color:#D4AF37;text-decoration:none;letter-spacing:0.05em;">
              ${escHtml(NOTIFY_EMAIL())}
            </a>
          </td>
        </tr>

        <!-- Gold bottom bar -->
        <tr><td style="background:#D4AF37;height:1px;font-size:0;">&nbsp;</td></tr>

        <!-- Footer -->
        <tr>
          <td style="padding:20px 48px;text-align:center;">
            <p style="margin:0 0 4px;font-size:9px;letter-spacing:0.25em;text-transform:uppercase;color:rgba(255,255,255,0.25);">
              The Dubai Mall · Emaar Properties · Downtown Dubai, UAE
            </p>
            <p style="margin:0;font-size:9px;color:rgba(255,255,255,0.2);">
              You are receiving this because you submitted an enquiry via thedubaimall.com
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`
}

/* ─── HTML escape helper ─── */
function escHtml(str: string): string {
  return (str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/* ══════════════════════════════════════════════════════════════════
   SERVER ACTIONS
══════════════════════════════════════════════════════════════════ */

export async function submitLeasingInquiry(
  _prev: FormResponse,
  formData: FormData
): Promise<FormResponse> {
  const p: Payload = {
    name:    formData.get('name')    as string,
    email:   formData.get('email')   as string,
    type:    formData.get('type')    as string,
    message: formData.get('message') as string,
  }

  const err = validate(p)
  if (err) return err

  // Run all three operations in parallel — none blocks the others
  const [, notifyOk, confirmOk] = await Promise.allSettled([
    addContact(p.email, p.name, LEASING_LIST()),

    sendEmail({
      to:      [{ email: NOTIFY_EMAIL(), name: 'Leasing Team' }],
      replyTo: { email: p.email, name: p.name },
      subject: `New Leasing Enquiry — ${p.name} (${p.type || 'unspecified'})`,
      html:    notificationEmail(p, 'Leasing'),
    }),

    sendEmail({
      to:      [{ email: p.email, name: p.name }],
      subject: 'Your enquiry has been received — The Dubai Mall',
      html:    confirmationEmail(p, 'Leasing'),
    }),
  ])

  const sent =
    notifyOk.status === 'fulfilled' && notifyOk.value === true

  if (!sent) {
    return {
      success: false,
      errors: {
        general: `Submission failed. Please reach us directly at ${NOTIFY_EMAIL()}`,
      },
    }
  }

  return { success: true, message: 'Our leasing team will reach out within 24 hours.' }
}

export async function submitSponsorshipInquiry(
  _prev: FormResponse,
  formData: FormData
): Promise<FormResponse> {
  const p: Payload = {
    name:    formData.get('name')    as string,
    email:   formData.get('email')   as string,
    type:    formData.get('type')    as string,
    message: formData.get('message') as string,
  }

  const err = validate(p)
  if (err) return err

  const [, notifyOk] = await Promise.allSettled([
    addContact(p.email, p.name, EVENTS_LIST()),

    sendEmail({
      to:      [{ email: NOTIFY_EMAIL(), name: 'Partnerships Team' }],
      replyTo: { email: p.email, name: p.name },
      subject: `New Sponsorship Enquiry — ${p.name} (${p.type || 'unspecified'})`,
      html:    notificationEmail(p, 'Sponsorship & Events'),
    }),

    sendEmail({
      to:      [{ email: p.email, name: p.name }],
      subject: 'Your enquiry has been received — The Dubai Mall',
      html:    confirmationEmail(p, 'Sponsorship & Events'),
    }),
  ])

  const sent =
    notifyOk.status === 'fulfilled' && notifyOk.value === true

  if (!sent) {
    return {
      success: false,
      errors: {
        general: `Submission failed. Please reach us directly at ${NOTIFY_EMAIL()}`,
      },
    }
  }

  return { success: true, message: 'Our partnerships team will be in touch within 24 hours.' }
}