'use client'

import SiteImage from './SiteImage'
import { useCopy } from './CopyProvider'
import { useEffect, useRef, useState } from 'react'
import { Award, X } from 'lucide-react'
import type { CMSCertification } from '@/lib/cms/certifications'
import { safeUrl } from '@/lib/safe-url'
import styles from './CertificationsSection.module.css'

const pictureOf = (cert: CMSCertification) => {
  const uploaded = typeof cert.file === 'object' ? cert.file?.url : undefined
  return safeUrl(uploaded && !/\.pdf($|\?)/i.test(uploaded) ? uploaded : cert.previewUrl)
}

export function CertificationsSection({ eyebrow, title, items = [] }: { eyebrow?: string; title?: string; items?: CMSCertification[] }) {
  const copy = useCopy()
  const [open, setOpen] = useState<CMSCertification | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
  }, [open])
  if (!items.length) return null
  const picture = open && pictureOf(open)
  // Keeps the browser's "save image" menu and drag-to-desktop away. A screenshot is always possible.
  const block = (event: React.SyntheticEvent) => event.preventDefault()
  return (
    <section className={styles.section}>
      <p className={styles.eyebrow}>{eyebrow || 'Credentials'}</p>
      <h2 className={styles.title}>{title || 'Certifications'}</h2>
      <ul className={styles.grid}>
        {items.map(cert => {
          const preview = pictureOf(cert)
          return (
            <li key={`${cert.title}-${cert.date}`}>
              <button type="button" onClick={() => setOpen(cert)} disabled={!preview} onContextMenu={block}>
                <span className={styles.sheet}>
                  {preview ? <SiteImage src={preview} alt="" width={640} height={480} sizes="(max-width: 1000px) 47vw, 320px" draggable={false} /> : <Award size={40} strokeWidth={1.2} />}
                  {preview && <span className={styles.open}>{copy.certificateViewLabel}</span>}
                </span>
                <strong>{cert.title}</strong>
                <span className={styles.meta}>{cert.issuer} · {cert.date}</span>
              </button>
            </li>
          )
        })}
      </ul>
      {open && picture && (
        <dialog ref={dialog} className={styles.dialog} aria-label={open.title} data-lenis-prevent
          onClose={() => setOpen(null)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
          <div className={styles.panel}>
            <header>
              <div>
                <strong>{open.title}</strong>
                <span className={styles.meta}>{open.issuer} · {open.date}</span>
              </div>
              <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X size={20} /></button>
            </header>
            <div className={styles.paper} onContextMenu={block}>
              <img src={picture} alt={`Certificate: ${open.title}`} draggable={false} />
              <span aria-hidden="true" />
            </div>
          </div>
        </dialog>
      )}
    </section>
  )
}
