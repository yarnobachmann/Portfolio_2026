import type { Metadata } from 'next'
import '../globals.css'
import { CopyProvider } from '@/components/CopyProvider'
import { getSiteContent } from '@/lib/cms/site-content'

export const metadata: Metadata = { title: 'Page editor', robots: { index: false, follow: false }, icons: { icon: '/assets/logo-wolf.png' } }

/** A bare layout: the site's scrolling and keyboard extras would get in the way of typing. */
export default async function EditorLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CopyProvider value={await getSiteContent()}>{children}</CopyProvider>
      </body>
    </html>
  )
}
