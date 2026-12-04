'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { isDocumentEvent, ready } from '@payloadcms/live-preview'
import { LayoutDashboard, Pencil } from 'lucide-react'
import styles from './AdminBar.module.css'

const target = (path: string): [string, string] => {
  const [, first, second] = path.split('/')
  if (first === 'projects' && second) return ['Edit this page', `/edit/${encodeURIComponent(second)}`]
  if (first === 'streaming' && second) return ['Edit this page', `/edit/channel/${encodeURIComponent(second)}`]
  return ['Edit this page', `/edit/page/${['projects', 'gallery', 'streaming', 'contact'].includes(first) ? first : 'home'}`]
}

/** Refreshes the page when it is previewed next to the form, and shows edit buttons to a signed-in owner. */
export default function AdminBar({ signedIn }: { signedIn: boolean }) {
  const path = usePathname()
  const router = useRouter()
  const [framed, setFramed] = useState(true)

  useEffect(() => {
    const inFrame = window.self !== window.top
    setFramed(inFrame)
    if (!inFrame) return
    const origin = window.location.origin
    const onMessage = (event: MessageEvent) => { if (isDocumentEvent(event, origin)) router.refresh() }
    window.addEventListener('message', onMessage)
    ready({ serverURL: origin })
    return () => window.removeEventListener('message', onMessage)
  }, [router, path])

  if (!signedIn || framed) return null
  const [label, href] = target(path)
  return (
    <div className={styles.bar}>
      <a href={href}><Pencil size={15} />{label}</a>
      <a href="/studio" aria-label="Dashboard"><LayoutDashboard size={15} /></a>
    </div>
  )
}
