'use client'

import { choiceLabel } from '@/lib/labels'
import type { SiteContentData } from '@/lib/site-content-defaults'
import { useCopy } from './CopyProvider'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react'
import type { CMSProject } from '@/lib/cms/projects'
import styles from './ProjectRows.module.css'

const coverOf = (project: CMSProject) =>
  project.thumbnail ?? (typeof project.image === 'object' && project.image?.url ? project.image : null)

/** Code-style label for development work, plain category for everything else. */
const label = (project: CMSProject, copy: SiteContentData) => (project.tag === 'Development' ? `// ${project.slug}` : choiceLabel(copy, 'tag', project.tag))

const still = (src: string) => !src.startsWith('/project-media/')

/** Large two-column images for the featured work. A project video plays while hovered, with sound when it has any. */
export function FeaturedRows({ projects }: { projects: CMSProject[] }) {
  return (
    <div className={styles.rows}>
      {projects.map(project => <FeaturedCard key={project.slug} project={project} />)}
    </div>
  )
}

function FeaturedCard({ project }: { project: CMSProject }) {
  const copy = useCopy()
  const cover = coverOf(project)
  // The first video on the project page, wherever it was put.
  const clip = project.blocks?.find(block => block.type === 'video' && block.clips.length)?.clips[0]
  const video = clip ? { src: clip.url, sound: clip.sound }
    : project.blocks?.length ? undefined
    : project.study?.chapters.find(chapter => chapter.video?.src)?.video
  const portrait = Boolean(cover?.width && cover.height && cover.width / cover.height < 1.25)
  const player = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  // Browsers only allow sound after the visitor has clicked somewhere; until then it plays silently.
  const play = (withSound: boolean) => {
    const element = player.current
    if (!element) return
    element.muted = !withSound
    setMuted(!withSound)
    element.play().catch(() => {
      element.muted = true
      setMuted(true)
      element.play().catch(() => {})
    })
  }

  return (
    <div
      className={styles.cell} data-playing={playing || undefined}
      onMouseEnter={() => {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) play(Boolean(video?.sound))
      }}
      onMouseLeave={() => player.current?.pause()}
    >
      <Link href={'/projects/' + project.slug} className={styles.row}>
        <div className={styles.media}>
          {cover && (
            <Image src={cover.url} alt={cover.alt || project.title} fill sizes="(max-width: 800px) 94vw, 660px"
              unoptimized={still(cover.url)} style={{ objectFit: portrait ? 'contain' : 'cover' }} />
          )}
          {video && (
            <video ref={player} className={styles.video} src={video.src} muted loop playsInline preload="none" aria-hidden="true"
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
          )}
        </div>
        <div className={styles.text}>
          <p className={styles.label}>{label(project, copy)}</p>
          <h3>{project.title}</h3>
          <p className={styles.desc}>{project.desc}</p>
        </div>
      </Link>
      {video?.sound && (
        <button type="button" className={styles.sound} aria-label={playing && !muted ? copy.projectSoundOff : copy.projectSoundOn}
          onClick={() => play(!playing || muted)}>
          {playing && !muted ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      )}
    </div>
  )
}

/** Everything else as a mosaic of picture cards: two wide ones, then three narrow ones, repeating. */
export function ProjectList({ projects }: { projects: CMSProject[] }) {
  const copy = useCopy()
  return (
    <ul className={styles.mosaic}>
      {projects.map(project => {
        const cover = coverOf(project)
        const portrait = Boolean(cover?.width && cover.height && cover.width / cover.height < 1.25)
        return (
          <li key={project.slug}>
            <Link href={'/projects/' + project.slug}>
              <span className={styles.shot}>
                {cover && (
                  <Image src={cover.url} alt="" fill sizes="(max-width: 800px) 94vw, 620px" unoptimized={still(cover.url)}
                    style={{ objectFit: portrait ? 'contain' : 'cover' }} />
                )}
                <span className={styles.arrow}><ArrowUpRight size={18} /></span>
              </span>
              <span className={styles.info}>
                <span className={styles.meta}><span className={styles.label}>{choiceLabel(copy, 'tag', project.tag)}</span><span>{project.year}</span></span>
                <strong>{project.title}</strong>
                <span className={styles.summary}>{project.desc}</span>
                <span className={styles.chips}>{project.tech?.slice(0, 3).map(item => <span key={item.label}>{item.label}</span>)}</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
