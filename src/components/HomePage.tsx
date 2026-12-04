'use client'

import Blocks from './Blocks'
import { toPageBlocks } from '@/lib/blocks'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { CMSHomepage } from '@/lib/cms/homepage'
import type { CMSProject } from '@/lib/cms/projects'
import type { CMSPhoto } from '@/lib/cms/gallery'
import type { CMSExperience } from '@/lib/cms/experience'
import type { CMSCertification } from '@/lib/cms/certifications'
import type { CMSSiteContent } from '@/lib/cms/site-content'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import About from './About'
import HomeHero from './HomeHero'
import { FeaturedRows } from './ProjectRows'
import { safeUrl } from '@/lib/safe-url'
import { NowBento } from './NowBento'
import { ExperienceTimeline } from './ExperienceTimeline'
import { CertificationsSection } from './CertificationsSection'
import StreamingSection from './StreamingSection'
import type { CMSStreaming } from '@/lib/cms/streaming'
import styles from './Home.module.css'

export default function HomePage({
  homepage,
  content,
  streaming,
  featuredProjects = [],
  featuredPhotos = [],
  experience = [],
  certifications = [],
  slot,
}: {
  /** The page editor's blocks. */
  slot?: React.ReactNode
  homepage: CMSHomepage
  content: CMSSiteContent
  streaming: CMSStreaming
  featuredProjects?: CMSProject[]
  featuredPhotos?: CMSPhoto[]
  experience?: CMSExperience[]
  certifications?: CMSCertification[]
}) {
  const { isMobile, px } = useBreakpoint()
  return (
    <main>
      <HomeHero homepage={homepage} name={content.heroName} />
      <About content={content} />

      {homepage.stats?.length > 0 && (
        <ul data-edit="homepage__stats" className={`${styles.wrap} ${styles.stats}`}>
          {homepage.stats.map((stat, index) => (
            <li key={index}><strong>{stat.value}{stat.suffix}</strong><span>{stat.label}</span></li>
          ))}
        </ul>
      )}

      {featuredProjects.length > 0 && (
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={styles.head}>
            <div><p className={styles.eyebrow}>{content.workEyebrow}</p><h2>{content.workTitle}</h2></div>
            <Link className={styles.more} href="/projects">{content.workLinkLabel}</Link>
          </div>
          <div data-edit="link:/studio#projects"><FeaturedRows projects={featuredProjects.slice(0, 4)} /></div>
        </section>
      )}

      {homepage.services?.length > 0 && (
        <section className={`${styles.wrap} ${styles.section}`}>
          <div className={styles.head}>
            <div><p className={styles.eyebrow}>{homepage.servicesEyebrow || 'What I do'}</p><h2>{homepage.servicesTitle || 'This is what I do'}</h2></div>
          </div>
          <ul data-edit="homepage__servicesEyebrow,homepage__servicesTitle,homepage__services" className={styles.services}>
            {homepage.services.map((service, index) => {
              const href = safeUrl(service.linkUrl)
              return (
                <li key={index}>
                  <b aria-hidden="true">{String(index + 1).padStart(2, '0')}</b>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  {href && (
                    <a className={styles.more} href={href} {...(service.openInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      {service.linkLabel || 'View more'}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {featuredPhotos.length > 0 && (
        <section className={styles.section}>
          <div className={`${styles.wrap} ${styles.head}`}>
            <div><p className={styles.eyebrow}>{content.photoEyebrow}</p><h2>{content.photoTitle}</h2></div>
            <Link className={styles.more} href="/gallery">{content.photoLinkLabel}</Link>
          </div>
          <div data-edit="link:/edit/list/gallery" className={`${styles.wrap} ${styles.photos}`}>
            {featuredPhotos.filter(photo => photo.image?.url).slice(0, 3).map(photo => (
              <Link key={photo.id} href="/gallery" className={styles.photo}>
                <img src={photo.image!.thumbnailUrl || photo.image!.url} alt={photo.image!.alt || photo.title} loading="lazy" decoding="async" />
                <span><small>{photo.filter}</small>{photo.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div data-edit="link:/edit/page/streaming"><StreamingSection data={streaming} /></div>

      <div style={{ paddingTop: '5rem' }} data-edit="homepage__nowEnabled,homepage__nowAvailabilityLabel,homepage__nowLocationNote,homepage__nowBuildingTitle,homepage__nowBuildingStack,homepage__nowShootingTitle,homepage__nowShootingNote">
        <NowBento homepage={homepage} px={px} isMobile={isMobile} />
      </div>
      <div data-edit="link:/edit/list/experience"><ExperienceTimeline items={experience} px={px} isMobile={isMobile} eyebrow={content.journeyEyebrow} title={content.journeyTitle} /></div>
      <div data-edit="link:/edit/list/certifications"><CertificationsSection items={certifications} eyebrow={content.certificationsEyebrow} title={content.certificationsTitle} /></div>

      {slot ?? (Boolean(homepage.layout?.length) && (
        <div className={`${styles.wrap} ${styles.section}`}><Blocks blocks={toPageBlocks(homepage.layout)} /></div>
      ))}

      <section className={`${styles.wrap} ${styles.cta}`}>
        <div>
          <p className={styles.eyebrow}>{content.ctaEyebrow}</p>
          <h2>{content.ctaTitle}</h2>
          <p>{content.ctaBody}</p>
        </div>
        <Link className={styles.primary} href="/contact">{content.ctaButtonLabel} <ArrowRight size={16} /></Link>
      </section>
    </main>
  )
}
