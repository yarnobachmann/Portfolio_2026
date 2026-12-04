'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'
import styles from './HomeHero.module.css'
import type { CMSHomepage } from '@/lib/cms/homepage'
import { safeUrl } from '@/lib/safe-url'
import HeroCanvas from './HeroCanvas'
import HeroParticles from './HeroParticles'

export default function HomeHero({ homepage, name }: { homepage: CMSHomepage; name: string }) {
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const heroBg = homepage.heroImage?.url || '/uploads/hero.png'
  const goTo = (value: string) => {
    const href = safeUrl(value)
    if (!href) return
    if (/^https?:/.test(href)) window.open(href, '_self', 'noopener,noreferrer')
    else router.push(href)
  }

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const word = containerRef.current?.querySelector<HTMLElement>('[data-hero-word]')
    if (!word) return

    // The name sinks behind the person while the photo stays put.
    const onScroll = () => { word.style.transform = `translate3d(0, ${Math.min(window.scrollY, window.innerHeight) * 0.35}px, 0)` }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [first, ...rest] = name.split(' ')
  // The cut-out belongs to this one photo; any other hero image is shown without it.
  const uploadedCutout = typeof homepage.heroCutout === 'object' ? homepage.heroCutout?.url : undefined
  const cutout = uploadedCutout ?? (/\/hero\.png$/i.test(heroBg) ? '/uploads/hero-cutout.webp' : undefined)

  return (
    <div ref={containerRef}>
      <section data-edit="homepage__heroImage,homepage__heroCutout,homepage__heroShowParticles,homepage__heroPrimaryHref,homepage__heroSecondaryHref,homepage__heroSidePanelEnabled,homepage__heroSidePanelEyebrow,homepage__heroSidePanelText" className={styles.hero}>
        <div className={styles.media}>
          <div className={styles.frame}>
            <Image src={heroBg} alt="" fill priority quality={90} sizes="(max-width: 800px) 300vw, 160vw" unoptimized={/^https?:/.test(heroBg)} style={{ objectFit: 'cover' }} />
          </div>
          <div className={styles.word} data-hero-word aria-hidden="true"><span className="hero-rise">{first}</span></div>
          {cutout && (
            <div className={styles.frame}>
              <Image src={cutout} alt="" fill priority unoptimized />
            </div>
          )}
          <div className={styles.shade} />
        </div>
        <HeroCanvas />
        {homepage.heroShowParticles !== false && <HeroParticles />}

        <div className={styles.top}>
          <p>{homepage.heroEyebrow}</p>
          {homepage.heroSidePanelEnabled !== false && (
            <p><b>{homepage.heroSidePanelEyebrow || 'Available now'}</b> {homepage.heroSidePanelText || 'Based in the Netherlands'}</p>
          )}
        </div>

        <div className={`hero-rise ${styles.content}`}>
          <div>
            <h1 className={styles.line}>
              <span className={styles.srOnly}>{first} </span>
              {rest.length > 0 && <small>{rest.join(' ')}</small>}
              <span>{homepage.heroLine1}</span> <em>{homepage.heroLine2}</em>
            </h1>
            <p className={styles.body}>{homepage.heroBody}</p>
            <div className={styles.actions}>
              <button className={styles.primary} onClick={() => goTo(homepage.heroPrimaryHref || '/gallery')}>
                <ImageIcon size={17} strokeWidth={1.7} />
                {homepage.heroPrimaryLabel || 'View gallery'}
              </button>
              <button className={styles.secondary} onClick={() => goTo(homepage.heroSecondaryHref || '/contact')}>
                {homepage.heroSecondaryLabel || 'Get in touch'}
                <ArrowRight size={17} strokeWidth={1.7} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
