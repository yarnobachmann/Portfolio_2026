'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function SmoothScroll() {
  const pathname = usePathname()
  const lenisRef = useRef<Lenis | null>(null)
  const previousPath = useRef(pathname)
  const isHistoryNavigation = useRef(false)

  useEffect(() => {
    const onPopState = () => { isHistoryNavigation.current = true }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // A new page starts at the top. Back/forward and #anchor links keep their own position.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    const fromHistory = isHistoryNavigation.current
    isHistoryNavigation.current = false
    if (fromHistory || window.location.hash) return
    // Lenis keeps its own target, so it has to be reset along with the window.
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    })

    lenisRef.current = lenis
    let raf = 0
    const frame = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(frame)
    }

    lenis.on('scroll', ScrollTrigger.update)
    raf = requestAnimationFrame(frame)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return null
}
