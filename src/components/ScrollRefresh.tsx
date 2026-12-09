'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Keeps ScrollTrigger positions right after moving between pages. */
export function ScrollRefresh() {
  const pathname = usePathname()
  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => clearTimeout(timer)
  }, [pathname])
  return null
}
