import { siteContentDefaults } from '@/lib/site-content-defaults'
import { getSiteContent } from '@/lib/cms/site-content'
import { getSiteSettings } from '@/lib/cms/site-settings'
import { NextResponse } from 'next/server'
import { getPayload } from '@/lib/payload'
import { clientKey, isRateLimited } from '@/lib/rate-limit'

const VALID_TYPES = ['Web Project', 'Photo Shoot', 'Internship / Job', 'Print / License', 'Other'] as const
const LIMITS = { name: 120, email: 200, subject: 200, message: 5000 }
const MAX_BODY_BYTES = 20_000
const WINDOW_MS = 10 * 60 * 1000

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status })

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const oneLine = (value: string) => value.replace(/[\r\n\t]+/g, ' ')

export async function POST(req: Request) {
  if (!req.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return fail(siteContentDefaults.contactErrorRequest, 415)
  }
  if (req.headers.get('sec-fetch-site') === 'cross-site') return fail(siteContentDefaults.contactErrorRequest, 403)
  if (Number(req.headers.get('content-length') || 0) > MAX_BODY_BYTES) return fail(siteContentDefaults.contactErrorTooLarge, 413)
  if (isRateLimited('contact:' + clientKey(req), 5, WINDOW_MS) || isRateLimited('contact:all', 60, WINDOW_MS)) {
    return fail(siteContentDefaults.contactErrorRate, 429)
  }

  const copy = await getSiteContent() // falls back to the built-in texts

  let body: Record<string, unknown>
  try {
    const raw = await req.text()
    if (raw.length > MAX_BODY_BYTES) return fail(copy.contactErrorTooLarge, 413)
    body = JSON.parse(raw)
    if (!body || typeof body !== 'object') throw new Error('not an object')
  } catch {
    return fail(copy.contactErrorInvalid, 400)
  }

  // Honeypot: people never see this field, simple bots fill it in.
  if (text(body.website)) return NextResponse.json({ ok: true })

  const name = oneLine(text(body.name))
  const email = text(body.email)
  const message = text(body.message)
  const inquiryType = VALID_TYPES.find(type => type === body.inquiryType) ?? 'Other'
  const subject = oneLine(text(body.subject) || `${inquiryType} inquiry from ${name}`).slice(0, LIMITS.subject)

  if (!name || !email || !message) return fail(copy.contactErrorMissing, 400)
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return fail(copy.contactErrorLong, 400)
  }
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email)) return fail(copy.contactErrorEmail, 400)

  let saved = false
  try {
    const payload = await getPayload()
    await payload.create({
      collection: 'messages',
      data: { name, email, inquiryType, subject, message, status: 'new' },
    })
    saved = true
  } catch (error) {
    console.error('Contact message could not be stored:', error instanceof Error ? error.message : error)
  }

  const notice = `New ${inquiryType} inquiry from ${name} (${email})\nSubject: ${subject}\n${message}`

  let notified = false
  if (process.env.SMTP_HOST) {
    try {
      const payload = await getPayload()
      await payload.sendEmail({
        to: (await getSiteSettings()).email,
        replyTo: { name, address: email },
        subject: `Website: ${subject}`,
        // Plain text, so nothing a visitor types is read as HTML.
        text: notice,
      })
      notified = true
    } catch (error) {
      console.error('Contact email failed:', error instanceof Error ? error.message : error)
    }
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // allowed_mentions stops a visitor from pinging people through the message.
        body: JSON.stringify({ content: notice.slice(0, 2000), allowed_mentions: { parse: [] } }),
        signal: AbortSignal.timeout(5000),
      })
      notified ||= response.ok
    } catch {
      console.error('Contact webhook failed.')
    }
  }

  if (!saved && !notified) return fail(copy.contactErrorSend, 503)
  return NextResponse.json({ ok: true })
}
