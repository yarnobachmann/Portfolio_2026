'use client'


'use client'

import { useCopy } from './CopyProvider'
import Image from 'next/image'
import { useId, useRef, useState, type MouseEvent } from 'react'
import type { ProjectImage } from '@/lib/cms/projects'
import styles from './ProjectDetail.module.css'

export default function ProjectVisuals({ visuals, title }: { visuals: ProjectImage[]; title: string }) {
  const copy = useCopy()
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const backdropPress = useRef(false)
  const descriptionId = useId()
  const current = selected === null ? null : visuals[selected]

  function isBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return false
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
    return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom
  }

  function move(delta: number) {
    setSelected(index => index === null ? null : (index + delta + visuals.length) % visuals.length)
  }

  return (
    <>
      <div className={styles.visuals} data-single={visuals.length === 1}>
        {visuals.map((image, index) => (
          <figure key={image.url}>
            <button type="button" className={styles.visualButton} aria-label={'Enlarge image ' + (index + 1) + ' of ' + visuals.length}
              onClick={event => {
                opener.current = event.currentTarget
                setSelected(index)
                dialog.current?.showModal()
              }}>
              <Image src={image.url} alt={image.alt ?? title} width={image.width ?? 1200} height={image.height ?? 750}
                sizes={visuals.length === 1 ? '(max-width: 720px) 92vw, 920px' : '(max-width: 720px) 92vw, 480px'}
                unoptimized={!image.url.startsWith('/project-media/')} />
              <span aria-hidden="true">↗</span>
            </button>
            {image.alt && <figcaption>{image.alt}</figcaption>}
          </figure>
        ))}
      </div>
      <dialog className={styles.dialog} ref={dialog} aria-label={title} aria-describedby={current ? descriptionId : undefined}
        data-lenis-prevent
        onPointerDown={event => { backdropPress.current = isBackdrop(event) }}
        onClick={event => {
          if (backdropPress.current && isBackdrop(event)) event.currentTarget.close()
          backdropPress.current = false
        }}
        onClose={() => {
          backdropPress.current = false
          setSelected(null)
          opener.current?.focus()
        }}
        onKeyDown={event => {
          if (visuals.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
          event.preventDefault()
          move(event.key === 'ArrowRight' ? 1 : -1)
        }}>
        <div className={styles.dialogControls}>
          <button type="button" autoFocus onClick={() => dialog.current?.close()}>{copy.projectCloseLabel}</button>
          {visuals.length > 1 && <div>
            <button type="button" aria-label={copy.projectPreviousImage} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label={copy.projectNextImage} onClick={() => move(1)}>→</button>
          </div>}
        </div>
        {current && (
          <figure>
            <Image src={current.url} alt={current.alt ?? title} width={current.width ?? 1200} height={current.height ?? 750}
              sizes="94vw" unoptimized={!current.url.startsWith('/project-media/')} />
            <figcaption id={descriptionId} aria-live="polite">{current.alt} <span>{(selected ?? 0) + 1} / {visuals.length}</span></figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
