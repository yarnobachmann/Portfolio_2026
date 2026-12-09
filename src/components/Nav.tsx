'use client'

import { useCopy } from './CopyProvider'
import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import gsap from 'gsap'
import { Mail, Menu, X } from 'lucide-react'
import type { CMSNavItem } from '@/lib/cms/navigation'
import { useBreakpoint } from '@/hooks/useBreakpoint'

const defaultItems: CMSNavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
]

export function Nav({ items, logo }: { items?: CMSNavItem[]; logo?: string | null }) {
  const copy = useCopy()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const navRef = useRef<HTMLElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const { isMobile } = useBreakpoint()

  const pages = items?.length ? items : defaultItems

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Close drawer on pathname change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Animate drawer open/close
  useEffect(() => {
    const drawer = drawerRef.current
    if (!drawer) return
    if (menuOpen) {
      gsap.set(drawer, { display: 'flex' })
      gsap.fromTo(drawer, { x: '100%' }, { x: 0, duration: 0.38, ease: 'power3.out' })
    } else {
      gsap.to(drawer, {
        x: '100%', duration: 0.32, ease: 'power3.in',
        onComplete: () => { gsap.set(drawer, { display: 'none' }) },
      })
    }
  }, [menuOpen])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      <nav data-edit="navigation__items,site-content__navLogo"
        ref={navRef}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: isMobile ? '0 20px' : '0 48px', height: '68px',
          background: scrolled ? 'rgba(21,19,18,0.88)' : 'linear-gradient(rgba(21,19,18,0.82), rgba(21,19,18,0.55) 60%, transparent)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.12)' : '1px solid transparent',
          transition: 'background 0.35s ease, border-color 0.35s ease',
        }}
      >
        {/* Brand */}
        <button
          onClick={() => router.push('/')}
          style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            flexShrink: 0,
          }}
        >
          <img
            src={logo || '/assets/logo-wolf.png'}
            style={{ width: '28px', height: '36px', objectFit: 'contain', filter: 'brightness(0) invert(1)', opacity: 0.88 }}
            alt=""
          />
          <span style={{
            fontSize: '16px', fontWeight: 500, color: '#faf9f6',
            letterSpacing: '-0.2px', fontFamily: 'DM Sans, sans-serif',
          }}>
            {copy.navBrand}
          </span>
        </button>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {pages.map(p => (
              <button
                key={p.href}
                onClick={() => router.push(p.href)}
                style={{
                  fontSize: '15px', fontWeight: 400,
                  background: isActive(p.href) ? 'rgba(255,255,255,0.12)' : 'transparent', border: 'none',
                  borderRadius: '8px', padding: '8px 16px',
                  color: isActive(p.href) ? '#faf9f6' : '#d6d2cc',
                  cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={e => {
                  if (!isActive(p.href)) e.currentTarget.style.color = '#faf9f6'
                }}
                onMouseLeave={e => {
                  if (!isActive(p.href)) e.currentTarget.style.color = '#d6d2cc'
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        {/* Desktop CTA */}
        {!isMobile && (
          <button
            onClick={() => router.push('/contact')}
            style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 500,
              borderRadius: '10px', padding: '9px 22px', cursor: 'pointer',
              background: 'var(--text)', color: 'var(--bg)', border: 'none',
              display: 'inline-flex', alignItems: 'center', gap: '7px',
              transition: 'filter 0.18s ease',
            }}
            className="pop-button"
            onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.08)' }}
            onMouseLeave={e => { e.currentTarget.style.filter = '' }}
          >
            <Mail size={14} />
            {copy.navButtonLabel}
          </button>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(o => !o)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#faf9f6', display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '6px',
            }}
            aria-label={copy.navMenuLabel}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </nav>

      {/* Mobile drawer: rendered outside nav so it doesn't share stacking context */}
      <div
        ref={drawerRef}
        style={{
          display: 'none',
          position: 'fixed', inset: 0, zIndex: 150,
          background: '#1c1815',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '40px',
        }}
      >
        {/* Close button */}
        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'absolute', top: '20px', right: '20px',
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#faf9f6', display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '6px',
          }}
          aria-label={copy.navCloseLabel}
        >
          <X size={28} />
        </button>

        {/* Drawer nav links */}
        {pages.map(p => (
          <button
            key={p.href}
            onClick={() => { router.push(p.href); setMenuOpen(false) }}
            style={{
              fontSize: '32px', fontWeight: 400,
              background: 'none', border: 'none',
              color: isActive(p.href) ? '#faf9f6' : '#d6d2cc',
              cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
              letterSpacing: '-0.5px',
              transition: 'color 0.15s ease',
              borderBottom: isActive(p.href) ? '1px solid #ff5f7e' : '1px solid transparent',
              paddingBottom: '4px',
            }}
          >
            {p.label}
          </button>
        ))}

        {/* Drawer CTA */}
        <button
          onClick={() => { router.push('/contact'); setMenuOpen(false) }}
          style={{
            fontFamily: 'DM Sans, sans-serif', fontSize: '16px', fontWeight: 500,
            borderRadius: '10px', padding: '12px 28px', cursor: 'pointer',
            background: 'var(--text)', color: 'var(--bg)', border: 'none',
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            transition: 'filter 0.18s ease',
          }}
          className="pop-button"
          onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.08)' }}
          onMouseLeave={e => { e.currentTarget.style.filter = '' }}
        >
          <Mail size={16} />
          {copy.navButtonLabel}
        </button>
      </div>
    </>
  )
}
