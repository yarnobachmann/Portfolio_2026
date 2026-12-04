'use client'

import Blocks from './Blocks'
import { useCopy } from './CopyProvider'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import type { StreamChannel } from '@/lib/cms/streaming'
import { safeUrl } from '@/lib/safe-url'
import { Clips, Screens } from './StreamGallery'
import styles from './ChannelPage.module.css'

export default function ChannelPage({ channel, slot }: { channel: StreamChannel; /** The page editor's blocks. */ slot?: React.ReactNode }) {
  const copy = useCopy()
  const video = safeUrl(channel.videoUrl)
  const vertical = safeUrl(channel.videoVerticalUrl)
  const image = safeUrl(channel.imageUrl)
  const logo = safeUrl(channel.logoUrl)
  const trailer = safeUrl(channel.trailerUrl)
  const clips = (channel.clips ?? []).filter(clip => safeUrl(clip.url))
  // In the page editor an empty section still shows, so there is something to click.
  const add = (fields: string, what: string) => slot !== undefined && (
    <section className={styles.section} data-edit={fields.split(' ').map(name => `channel__${name}`).join(',')}>
      <p style={{ padding: '2rem', border: '2px dashed var(--line)', borderRadius: 18, textAlign: 'center' }}>+ Add {what}</p>
    </section>
  )
  return (
    <main className={`${styles.page} ${channel.theme === 'violet' ? styles.violet : styles.rose}`}>
      <header data-edit="channel__videoUrl,channel__videoVerticalUrl,channel__imageUrl,channel__theme,channel__language" className={styles.hero}>
        <div className={styles.wrap}>
          <Link href="/streaming" className={styles.back}><ArrowLeft size={16} />{copy.channelBackLabel}</Link>
          <div className={styles.intro}>
            <div>
              <h1 data-edit="channel__logoUrl,channel__name">{logo ? <img src={logo} alt={channel.name} /> : channel.name}</h1>
              <p>{channel.description}</p>
              <ul data-edit="channel__links" className={styles.links}>
                {channel.links?.map((link, index) => safeUrl(link.url) && (
                  <li key={index}><a href={safeUrl(link.url)} target="_blank" rel="noopener noreferrer">{link.platform}<ArrowUpRight size={15} /></a></li>
                ))}
              </ul>
            </div>
            <div className={styles.visual}>
              {video ? (
                <video autoPlay muted loop playsInline controls preload="metadata">
                  {vertical && <source src={vertical} media="(max-width: 800px)" />}
                  <source src={video} />
                </video>
              ) : image && <img src={image} alt="" />}
            </div>
          </div>
        </div>
      </header>

      <div className={styles.wrap}>
        {trailer && (
          <section data-edit="channel__trailerUrl,channel__trailerPoster" className={styles.section}>
            <h2>{copy.channelTrailerTitle}</h2>
            <video className={styles.trailer} controls playsInline preload="none" poster={safeUrl(channel.trailerPoster)} aria-label={`${channel.name} channel trailer`}>
              <source src={trailer} type="video/mp4" />
            </video>
          </section>
        )}

        {!trailer && add('trailerUrl trailerPoster', 'a trailer')}
        {!channel.highlights?.length && add('highlights', 'highlights')}
        {!channel.shots?.length && add('shots', 'pictures')}
        {!clips.length && add('clips', 'clips')}

        {channel.story && (
          <section className={styles.story}>
            <h2>{copy.channelStoryTitle}</h2>
            <div>{typeof channel.story === 'string'
              ? channel.story.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)
              : <div style={{ whiteSpace: 'pre-wrap' }}>{channel.story}</div>}</div>
          </section>
        )}

        {slot ?? (Boolean(channel.blocks?.length) && <div className={styles.section}><Blocks blocks={channel.blocks!} /></div>)}

        {Boolean(channel.highlights?.length) && (
          <section data-edit="channel__highlights" className={styles.section}>
            <h2>{copy.channelHighlightsTitle}</h2>
            <ol className={styles.highlights}>
              {channel.highlights!.map((item, index) => <li key={index}><h3>{item.title}</h3><p>{item.text}</p></li>)}
            </ol>
          </section>
        )}

        {Boolean(channel.shots?.length) && (
          <section data-edit="channel__shots" className={styles.section}>
            <h2>{copy.channelShotsTitle}</h2>
            <Screens shots={channel.shots!} />
          </section>
        )}

        {clips.length > 0 && (
          <section data-edit="channel__clips" className={styles.section}>
            <h2>{copy.channelClipsTitle}</h2>
            <Clips clips={clips} />
          </section>
        )}
      </div>
    </main>
  )
}
