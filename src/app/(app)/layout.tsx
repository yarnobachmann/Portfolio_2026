import { headers } from 'next/headers'
import { getPayload } from '@/lib/payload'
import AdminBar from '@/components/AdminBar'
import type { Metadata } from 'next'
import '../globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { SmoothScroll } from '@/components/SmoothScroll'
import { CommandPalette } from '@/components/CommandPalette'
import { DevTerminal } from '@/components/DevTerminal'
import { ScrollProgressAndCursor } from '@/components/ScrollProgressAndCursor'
import { RouteCurtain } from '@/components/RouteCurtain'
import { getSiteSettings } from '@/lib/cms/site-settings'
import { getNavigation } from '@/lib/cms/navigation'
import { getStreaming } from '@/lib/cms/streaming'
import { getSiteContent } from '@/lib/cms/site-content'
import { CopyProvider } from '@/components/CopyProvider'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return {
    title: settings.siteTitle,
    description: settings.siteDescription,
    icons: {
      icon: '/assets/logo-wolf.png',
      apple: '/assets/logo-wolf.png',
    },
  }
}

/** Only decides whether to show the edit button; the admin itself checks the login again. */
async function isSignedIn() {
  try {
    return Boolean((await (await getPayload()).auth({ headers: await headers() })).user)
  } catch {
    return false
  }
}

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const signedIn = await isSignedIn()
  const [settings, navItems, content, streaming] = await Promise.all([
    getSiteSettings(),
    getNavigation(),
    getSiteContent(),
    getStreaming(),
  ])

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings.siteName || 'Yarno Bachmann',
    jobTitle: content.metaJobTitle,
    url: process.env.NEXT_PUBLIC_SERVER_URL || 'https://yarnobachmann.nl',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'NL',
    },
    sameAs: [
      settings.github,
      settings.instagram,
      settings.linkedin,
    ].filter(Boolean),
  }

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body id="top">
        <CopyProvider value={content}>
        <RouteCurtain />
        <AdminBar signedIn={signedIn} />
        <ScrollProgressAndCursor />
        <SmoothScroll />
        <Nav items={navItems} logo={content.logoUrl} />
        <CommandPalette email={settings.email} />
        <DevTerminal email={settings.email} />
        {children}
        <Footer settings={settings} navItems={navItems} tagline={content.footerTagline} channels={streaming.channels} />
        </CopyProvider>
      </body>
    </html>
  )
}
