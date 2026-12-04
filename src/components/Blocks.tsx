'use client'

import { useRef } from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { PageBlock, Picture } from '@/lib/blocks'
import { safeUrl } from '@/lib/safe-url'
import { useCopy } from './CopyProvider'
import CodeExample from './CodeExample'
import ProjectVisuals from './ProjectVisuals'
import { Clips, Screens } from './StreamGallery'
import styles from './Blocks.module.css'

function Carousel({ pictures, label }: { pictures: Picture[]; label: string }) {
  const copy = useCopy()
  const track = useRef<HTMLDivElement>(null)
  const move = (by: number) => {
    const element = track.current
    if (!element) return
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollBy({ left: by * element.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
  }
  return (
    <div className={styles.carousel}>
      <div ref={track} className={styles.track} tabIndex={0} role="region" aria-label={label} data-lenis-prevent-horizontal>
        {pictures.map(picture => (
          <figure key={picture.url}>
            <img src={safeUrl(picture.url)} alt={picture.alt ?? ''} loading="lazy" />
            {picture.alt && <figcaption>{picture.alt}</figcaption>}
          </figure>
        ))}
      </div>
      {pictures.length > 1 && (
        <div className={styles.arrows}>
          <button type="button" aria-label={copy.projectPreviousImage} onClick={() => move(-1)}><ChevronLeft size={20} /></button>
          <button type="button" aria-label={copy.projectNextImage} onClick={() => move(1)}><ChevronRight size={20} /></button>
        </div>
      )}
    </div>
  )
}

/** `text` replaces the rich text, so the page editor can make it typeable. */
export function Content({ block, text }: { block: PageBlock; text?: React.ReactNode }) {
  const [first] = block.pictures
  switch (block.type) {
    case 'text':
      return <>{text !== undefined ? text : block.body ? <RichText data={block.body} className={styles.rich} /> : null}</>
    case 'image':
      return first ? <ProjectVisuals visuals={[first]} title={block.heading ?? ''} /> : null
    case 'gallery':
      return block.pictures.length ? <ProjectVisuals visuals={block.pictures} title={block.heading ?? ''} /> : null
    case 'carousel':
      return block.pictures.length ? <Carousel pictures={block.pictures} label={block.heading || 'Carousel'} /> : null
    case 'viewer':
      return <Screens shots={block.pictures.map(picture => ({ url: picture.url, caption: picture.alt }))} />
    case 'video': {
      const [video] = block.clips
      if (!video) return null
      return (
        <figure className={styles.video}>
          <video controls playsInline preload={video.poster ? 'none' : 'metadata'} poster={safeUrl(video.poster)} aria-label={video.caption}>
            <source src={safeUrl(video.url)} type={/\.webm($|\?)/i.test(video.url) ? 'video/webm' : 'video/mp4'} />
          </video>
          {video.caption && <figcaption>{video.caption}</figcaption>}
        </figure>
      )
    }
    case 'clips':
      return <Clips clips={block.clips} />
    case 'columns':
      return (
        <div className={styles.columns} data-left={block.pictureLeft || undefined}>
          <div>{text !== undefined ? text : block.body && <RichText data={block.body} className={styles.rich} />}</div>
          {first && <img src={safeUrl(first.url)} alt={first.alt ?? ''} loading="lazy" />}
        </div>
      )
    case 'code':
      return block.code ? <CodeExample example={{ title: '', language: block.language ?? '', source: block.source, explanation: block.explanation, code: block.code, note: block.note }} /> : null
    case 'button': {
      const href = safeUrl(block.href)
      return href && block.label ? <a className={styles.button} href={href}>{block.label}</a> : null
    }
    default:
      return null
  }
}

export const blockId = (index: number) => 'section-' + (index + 1)

/** The blocks built in the admin, in the order they were dragged into. */
export default function Blocks({ blocks, className }: { blocks: PageBlock[]; className?: string }) {
  return (
    <div className={`${styles.blocks} ${className ?? ''}`}>
      {blocks.map((block, index) => (
        <section key={block.id} id={blockId(index)}>
          {block.heading && <h2>{block.heading}</h2>}
          <Content block={block} />
        </section>
      ))}
    </div>
  )
}
