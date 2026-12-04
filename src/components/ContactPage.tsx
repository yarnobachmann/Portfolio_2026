'use client'

import { useCopy } from './CopyProvider'
import { useRef, useState } from 'react'
import { ArrowUpRight, Camera, Check, Code2, Copy, Briefcase, Image as ImageIcon, MessageCircle, Send } from 'lucide-react'
import type { CMSSiteSettings } from '@/lib/cms/site-settings'
import { siteContentDefaults, type SiteContentData } from '@/lib/site-content-defaults'
import { safeUrl } from '@/lib/safe-url'
import styles from './ContactPage.module.css'

type FormState = { name: string; email: string; inquiryType: string; subject: string; message: string }

const INQUIRY_TYPES = [
  { value: 'Web Project', label: 'contactTopicWeb' as const, icon: Code2 },
  { value: 'Photo Shoot', label: 'contactTopicPhoto' as const, icon: Camera },
  { value: 'Internship / Job', label: 'contactTopicJob' as const, icon: Briefcase },
  { value: 'Print / License', label: 'contactTopicPrint' as const, icon: ImageIcon },
  { value: 'Other', label: 'contactTopicOther' as const, icon: MessageCircle },
]

const defaultSettings: CMSSiteSettings = {
  siteName: 'Yarno Bachmann',
  siteTitle: '',
  siteDescription: '',
  email: 'yarnobachmann@gmail.com',
  location: 'Emmen, Netherlands',
  education: 'NHL Stenden, Emmen',
  copyright: '© 2026 Yarno Bachmann',
}

export default function ContactPage({ settings = defaultSettings, content = siteContentDefaults }: { settings?: CMSSiteSettings; content?: SiteContentData }) {
  const copy = useCopy()
  const [form, setForm] = useState<FormState>({ name: '', email: '', inquiryType: 'Web Project', subject: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const honeypot = useRef<HTMLInputElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot.current?.value ?? '' }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || copy.contactErrorGeneric)
      } else {
        setSubmitted(true)
        setForm({ name: '', email: '', inquiryType: 'Web Project', subject: '', message: '' })
      }
    } catch {
      setErrorMsg(copy.contactErrorNetwork)
    } finally {
      setSubmitting(false)
    }
  }

  const email = settings.email || defaultSettings.email
  const copyEmail = () => {
    navigator.clipboard?.writeText(email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    }).catch(() => {})
  }
  const field = (key: keyof FormState) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(prev => ({ ...prev, [key]: e.target.value })),
  })
  const links = [
    { label: 'GitHub', href: safeUrl(settings.github) },
    { label: 'Instagram', href: safeUrl(settings.instagram) },
    { label: 'LinkedIn', href: safeUrl(settings.linkedin) },
  ].filter(link => link.href)

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{content.contactEyebrow}</p>
        <h1>{content.contactTitle}</h1>
        <p className={styles.intro}>{content.contactIntro}</p>
        <div data-edit="site-settings__email" className={styles.mail}>
          <a href={`mailto:${email}`}>{email}</a>
          <button type="button" onClick={copyEmail} aria-label={copy.contactCopyAria}>
            {copied ? <Check size={18} /> : <Copy size={18} />}<span aria-live="polite">{copied ? copy.contactCopiedLabel : copy.contactCopyLabel}</span>
          </button>
        </div>
      </header>

      <div className={styles.body}>
        <aside data-edit="site-settings__github,site-settings__instagram,site-settings__linkedin,site-settings__location,site-settings__education">
          {links.length > 0 && <ul className={styles.links}>
            {links.map(link => (
              <li key={link.label}><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight /></a></li>
            ))}
          </ul>}
          <dl className={styles.facts}>
            {settings.location && <div><dt>{copy.contactBasedLabel}</dt><dd>{settings.location}</dd></div>}
            {settings.education && <div><dt>{copy.contactStudyingLabel}</dt><dd>{settings.education}</dd></div>}
            <div><dt>{copy.contactReplyLabel}</dt><dd>{content.contactResponseNote}</dd></div>
          </dl>
        </aside>

        <div className={styles.card} data-edit="site-content__contactNameLabel,site-content__contactNamePlaceholder,site-content__contactEmailLabel,site-content__contactEmailPlaceholder,site-content__contactSubjectLabel,site-content__contactSubjectPlaceholder,site-content__contactMessageLabel,site-content__contactMessagePlaceholder,site-content__contactTopicWeb,site-content__contactTopicPhoto,site-content__contactTopicJob,site-content__contactTopicPrint,site-content__contactTopicOther,site-content__contactSendingLabel,site-content__contactSentTitle,site-content__contactSentBody,site-content__contactAgainLabel">
          {submitted ? (
            <div className={styles.done} role="status">
              <span><Check size={36} /></span>
              <h2>{copy.contactSentTitle}</h2>
              <p>{copy.contactSentBody}</p>
              <button type="button" onClick={() => setSubmitted(false)}>{copy.contactAgainLabel}</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.honeypot} />
              <fieldset>
                <legend><b>1</b>{copy.contactStep1}</legend>
                <div className={styles.types}>
                  {INQUIRY_TYPES.map(({ value, label, icon: Icon }) => (
                    <button key={value} type="button" aria-pressed={form.inquiryType === value} onClick={() => setForm(prev => ({ ...prev, inquiryType: value }))}>
                      <Icon size={22} strokeWidth={1.6} />{copy[label]}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend><b>2</b>{copy.contactStep2}</legend>
                <div className={styles.pair}>
                  <label>{copy.contactNameLabel}<input {...field('name')} placeholder={copy.contactNamePlaceholder} autoComplete="name" maxLength={120} required /></label>
                  <label>{copy.contactEmailLabel}<input {...field('email')} type="email" placeholder={copy.contactEmailPlaceholder} autoComplete="email" maxLength={200} required /></label>
                </div>
              </fieldset>
              <fieldset>
                <legend><b>3</b>{copy.contactStep3}</legend>
                <label>{copy.contactSubjectLabel}<input {...field('subject')} placeholder={copy.contactSubjectPlaceholder} maxLength={200} /></label>
                <label>{copy.contactMessageLabel}<textarea {...field('message')} placeholder={copy.contactMessagePlaceholder} maxLength={5000} rows={6} required /></label>
                <small>{form.message.length} / 5000</small>
              </fieldset>
              {errorMsg && <p className={styles.error} role="alert">{errorMsg}</p>}
              <button type="submit" className={styles.send} disabled={submitting}>
                {submitting ? copy.contactSendingLabel : copy.contactSendLabel}<Send size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
