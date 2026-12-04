'use client'

import { useCopy } from './CopyProvider'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { CMSStreaming } from '@/lib/cms/streaming'
import { channelSlug } from '@/lib/channel-slug'
import { safeUrl } from '@/lib/safe-url'
import styles from './StreamingSection.module.css'

export default function StreamingSection({ data, showHeading = true }: { data: CMSStreaming; showHeading?: boolean }) {
  const copy = useCopy()
  return (
    <section className={styles.section}>
      {showHeading && (
        <>
          <p className={styles.eyebrow}>{data.eyebrow}</p>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.intro}>{data.intro}</p>
        </>
      )}
      <div data-edit="streaming__channels" className={styles.channels}>
        {data.channels.map((channel, index) => {
          const logo = safeUrl(channel.logoUrl)
          const image = safeUrl(channel.imageUrl)
          const video = safeUrl(channel.videoUrl)
          const vertical = safeUrl(channel.videoVerticalUrl)
          const page = `/streaming/${channelSlug(channel)}`
          return (
            <article key={index} className={`${styles.channel} ${channel.theme === 'violet' ? styles.violet : styles.rose}`}>
              <Link href={page} className={styles.stage} aria-label={`More about ${channel.name}`}>
                {video
                  ? (
                    <video autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
                      {vertical && <source src={vertical} media="(max-width: 800px)" />}
                      <source src={video} />
                    </video>
                  )
                  : image && <img className={styles.character} src={image} alt="" loading="lazy" />}
                {channel.language && <span className={styles.badge}>{channel.language}</span>}
              </Link>
              <div className={styles.body}>
                <h3>{logo ? <img src={logo} alt={channel.name} loading="lazy" /> : channel.name}</h3>
                <p>{channel.description}</p>
                <Link href={page} className={styles.more}>
                  <span>{copy.streamingStoryLabel}{Boolean(channel.highlights?.length) && <small>{channel.highlights!.length} {copy.streamingStoryCount}</small>}</span>
                  <ArrowRight size={18} />
                </Link>
                <ul>
                  {channel.links?.map((link, at) => safeUrl(link.url) && (
                    <li key={at}>
                      <a href={safeUrl(link.url)} target="_blank" rel="noopener noreferrer">
                        <b>{link.platform}</b><span>{link.handle}</span><ArrowUpRight size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
