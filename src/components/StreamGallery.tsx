'use client'

import { useCopy } from './CopyProvider'
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { safeUrl } from '@/lib/safe-url'
import type { StreamChannel } from '@/lib/cms/streaming'
import styles from './StreamGallery.module.css'

type Shot = NonNullable<StreamChannel['shots']>[number]
type Clip = NonNullable<StreamChannel['clips']>[number]

/** One big screen with a strip of thumbnails; cut-out characters stand underneath without a box. */
export function Screens({ shots }: { shots: Shot[] }) {
  const usable = shots.filter(shot => safeUrl(shot.url))
  const screens = usable.filter(shot => !shot.character)
  const characters = usable.filter(shot => shot.character)
  const [active, setActive] = useState(0)
  const current = screens[active] ?? screens[0]
  return (
    <>
      {current && (
        <div className={styles.viewer}>
          <figure className={styles.screen}>
            <img key={current.url} src={safeUrl(current.url)} alt={current.caption || ''} />
            {current.caption && <figcaption>{current.caption}</figcaption>}
          </figure>
          {screens.length > 1 && (
            <div className={styles.strip}>
              {screens.map((shot, index) => (
                <button key={shot.url} type="button" aria-pressed={shot === current} aria-label={shot.caption || `Screen ${index + 1}`} onClick={() => setActive(index)}>
                  <img src={safeUrl(shot.url)} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      {characters.length > 0 && (
        <ul className={styles.characters}>
          {characters.map(shot => (
            <li key={shot.url}><img src={safeUrl(shot.url)} alt="" loading="lazy" /><span>{shot.caption}</span></li>
          ))}
        </ul>
      )}
    </>
  )
}

/** Clips as posters: a large one up front, upright ones in a sideways reel, played one at a time in a theatre. */
export function Clips({ clips }: { clips: Clip[] }) {
  const copy = useCopy()
  const usable = clips.filter(clip => safeUrl(clip.url))
  const wide = usable.filter(clip => !clip.vertical)
  const tall = usable.filter(clip => clip.vertical)
  const order = [...wide, ...tall]
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const reel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal()
  }, [open])

  const step = (by: number) => setOpen(value => value === null ? value : (value + by + order.length) % order.length)
  const scroll = (by: number) => reel.current?.scrollBy({ left: by * reel.current.clientWidth * 0.8, behavior: 'smooth' })
  const current = open === null ? null : order[open]

  const card = (clip: Clip) => (
    <button key={clip.url} type="button" className={styles.card} onClick={() => setOpen(order.indexOf(clip))}>
      {safeUrl(clip.poster) && <img src={safeUrl(clip.poster)} alt="" loading="lazy" />}
      <span className={styles.play} aria-hidden="true"><Play size={20} fill="currentColor" /></span>
      <span className={styles.caption}>{clip.caption || copy.channelClipFallback}</span>
    </button>
  )

  return (
    <>
      {wide.length > 0 && <div className={styles.wide}>{wide.map(card)}</div>}
      {tall.length > 0 && (
        <div className={styles.reelBox}>
          <div className={styles.reel} ref={reel} data-lenis-prevent-horizontal>{tall.map(card)}</div>
          <div className={styles.arrows}>
            <button type="button" aria-label={copy.channelPreviousLabel} onClick={() => scroll(-1)}><ChevronLeft size={20} /></button>
            <button type="button" aria-label={copy.channelNextLabel} onClick={() => scroll(1)}><ChevronRight size={20} /></button>
          </div>
        </div>
      )}
      {current && (
        <dialog ref={dialog} className={styles.theatre} aria-label={current.caption || copy.channelClipFallback} data-lenis-prevent
          onClose={() => setOpen(null)}
          onKeyDown={event => { if (event.key === 'ArrowLeft') step(-1); if (event.key === 'ArrowRight') step(1) }}
          onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
          <div className={styles.stage} data-vertical={Boolean(current.vertical)}>
            <header>
              <strong>{current.caption || copy.channelClipFallback}</strong>
              <span>{open! + 1} / {order.length}</span>
              <button type="button" aria-label={copy.channelCloseLabel} onClick={() => dialog.current?.close()}><X size={20} /></button>
            </header>
            <video key={current.url} src={safeUrl(current.url)} poster={safeUrl(current.poster)} controls autoPlay playsInline />
            <footer>
              <button type="button" aria-label={copy.channelPreviousLabel} onClick={() => step(-1)}><ChevronLeft size={22} /></button>
              <button type="button" aria-label={copy.channelNextLabel} onClick={() => step(1)}><ChevronRight size={22} /></button>
            </footer>
          </div>
        </dialog>
      )}
    </>
  )
}
