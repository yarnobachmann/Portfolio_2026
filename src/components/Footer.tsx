'use client'

import { useCopy } from './CopyProvider'
import Link from 'next/link'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import type { CMSSiteSettings } from '@/lib/cms/site-settings'
import type { CMSNavItem } from '@/lib/cms/navigation'
import type { StreamChannel } from '@/lib/cms/streaming'
import { safeUrl } from '@/lib/safe-url'
import FooterExtras from './FooterExtras'
import styles from './Footer.module.css'

export function Footer({ settings, navItems, tagline, channels = [] }: {
  settings: CMSSiteSettings
  navItems: CMSNavItem[]
  tagline?: string
  channels?: StreamChannel[]
}) {
  const copy = useCopy()
  const socials = [
    { label: 'GitHub', href: safeUrl(settings.github) },
    { label: 'Instagram', href: safeUrl(settings.instagram) },
    { label: 'LinkedIn', href: safeUrl(settings.linkedin) },
    { label: 'Email', href: safeUrl(`mailto:${settings.email || 'yarnobachmann@gmail.com'}`) },
  ].filter(social => social.href)

  return (
    <footer data-edit="site-content__footerTagline,site-settings__siteName,site-settings__copyright,navigation__items" className={styles.footer}>
      <div className={styles.wrap}>
        <Link href="/contact" className={styles.cta}>
          <span>{copy.footerCtaTop}<em>{copy.footerCtaBottom}</em></span>
          <i><ArrowUpRight /></i>
        </Link>

        <div className={styles.columns}>
          <div>
            <p>{tagline}</p>
            <FooterExtras location={settings.location} />
          </div>
          <nav aria-label="Footer">
            <h2>{copy.footerPagesTitle}</h2>
            {navItems.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
          <div>
            <h2>{copy.footerSocialTitle}</h2>
            {socials.map(social => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">{social.label}</a>)}
          </div>
          {channels.map(channel => (
            <div key={channel.name}>
              <h2>{channel.name}</h2>
              {channel.links?.map(link => safeUrl(link.url) && <a key={link.url} href={safeUrl(link.url)} target="_blank" rel="noopener noreferrer">{link.platform}</a>)}
            </div>
          ))}
        </div>
      </div>

      <p className={styles.giant} aria-hidden="true">{settings.siteName.split(' ')[0]}</p>

      <div className={`${styles.wrap} ${styles.bottom}`}>
        <span>{settings.copyright}. {copy.footerRights}</span>
        <a href="#top">{copy.footerTopLabel} <ArrowUp size={14} /></a>
      </div>
    </footer>
  )
}
