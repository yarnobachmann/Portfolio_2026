'use client'

import { useCopy } from './CopyProvider'
import { useEffect, useRef, useState } from 'react'

export function ScrollProgressAndCursor() {
  const copy = useCopy()
  const barRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const [finePointer, setFinePointer] = useState(false)

  useEffect(() => {
    const updateBar = () => {
      if (!barRef.current) return
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      barRef.current.style.transform = `scaleX(${ratio})`
    }
    updateBar()
    window.addEventListener('scroll', updateBar, { passive: true })
    window.addEventListener('resize', updateBar, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateBar)
      window.removeEventListener('resize', updateBar)
    }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    setFinePointer(mq.matches)
    if (!mq.matches) return

    let mx = -100
    let my = -100
    let cx = -100
    let cy = -100
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      const target = e.target as HTMLElement | null
      if (target?.closest('.gallery-photo, .photo-thumb')) {
        setLabel(copy.galleryCursorLabel)
      } else if (target?.closest('.project-card')) {
        setLabel(copy.projectCursorLabel)
      } else {
        setLabel(null)
      }
    }

    const tick = () => {
      cx += (mx - cx) * 0.22
      cy += (my - cy) * 0.22
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [copy])

  return (
    <>
      {/* 2px top scroll progress line */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          zIndex: 1300,
          pointerEvents: 'none',
          background: 'transparent',
        }}
      >
        <div
          ref={barRef}
          style={{
            width: '100%',
            height: '100%',
            transformOrigin: 'left center',
            transform: 'scaleX(0)',
            background: 'linear-gradient(90deg, #ff5f7e, #ffb35c, #4fd1c5)',
            boxShadow: '0 0 10px rgba(255,95,126,0.65)',
          }}
        />
      </div>

      {/* Contextual desktop cursor pill */}
      {finePointer && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 1250,
            pointerEvents: 'none',
            opacity: label ? 1 : 0,
            transition: 'opacity 0.18s ease, width 0.2s ease, height 0.2s ease',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(18,15,13,0.86)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,95,126,0.55)',
            color: '#faf9f6',
            fontFamily: 'Geist Mono, monospace',
            fontSize: '11px',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
          }}
        >
          {label}
        </div>
      )}
    </>
  )
}
