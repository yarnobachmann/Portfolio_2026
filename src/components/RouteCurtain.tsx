'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function RouteCurtain() {
  const pathname = usePathname()
  const barRef = useRef<HTMLDivElement>(null)
  const firstMount = useRef(true)

  useEffect(() => {
    // Keep ScrollTrigger positions fresh across client route transitions
    const t = setTimeout(() => ScrollTrigger.refresh(), 120)

    if (firstMount.current) {
      firstMount.current = false
      return () => clearTimeout(t)
    }

    // Subtle non-blocking top shimmer + gentle page settle
    const bar = barRef.current
    if (bar) {
      gsap.killTweensOf(bar)
      gsap.fromTo(
        bar,
        { scaleX: 0, opacity: 1, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.32,
          ease: 'power2.out',
          onComplete: () => {
            gsap.to(bar, { opacity: 0, duration: 0.22, ease: 'power2.out' })
          },
        }
      )
    }

    return () => clearTimeout(t)
  }, [pathname])

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        zIndex: 1400,
        opacity: 0,
        background: 'linear-gradient(90deg, #ff5f7e, #ffb35c, #4fd1c5)',
        boxShadow: '0 0 14px rgba(255,95,126,0.75)',
        pointerEvents: 'none',
      }}
    />
  )
}
