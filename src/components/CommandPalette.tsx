'use client'

import { choiceLabel } from '@/lib/labels'
import { useCopy } from './CopyProvider'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Search,
  Home,
  Images,
  FolderGit2,
  Mail,
  Copy,
  Check,
  Camera,
  ArrowRight,
  Command,
} from 'lucide-react'

type PaletteAction = {
  id: string
  label: string
  hint: string
  group: string
  keywords: string
  icon: React.ReactNode
  run: () => void
}

export function CommandPalette({ email = 'yarnobachmann@gmail.com' }: { email?: string }) {
  const copy = useCopy()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const actions = useMemo<PaletteAction[]>(() => {
    const go = (href: string) => {
      setOpen(false)
      router.push(href)
    }
    return [
      {
        id: 'nav-home',
        label: copy.paletteHome,
        hint: '/',
        group: copy.paletteGroupPages,
        keywords: 'home start landing index',
        icon: <Home size={15} strokeWidth={1.6} />,
        run: () => go('/'),
      },
      {
        id: 'nav-gallery',
        label: copy.paletteGallery,
        hint: '/gallery',
        group: copy.paletteGroupPages,
        keywords: 'photos gallery photography pictures camera',
        icon: <Images size={15} strokeWidth={1.6} />,
        run: () => go('/gallery'),
      },
      {
        id: 'nav-projects',
        label: copy.paletteProjects,
        hint: '/projects',
        group: copy.paletteGroupPages,
        keywords: 'projects code work development web',
        icon: <FolderGit2 size={15} strokeWidth={1.6} />,
        run: () => go('/projects'),
      },
      {
        id: 'nav-contact',
        label: copy.paletteContact,
        hint: '/contact',
        group: copy.paletteGroupPages,
        keywords: 'contact email hire book shoot message',
        icon: <Mail size={15} strokeWidth={1.6} />,
        run: () => go('/contact'),
      },
      {
        id: 'cat-landscape',
        label: `${copy.paletteFilterPrefix} ${choiceLabel(copy, 'photo', 'Landscape')}`,
        hint: copy.paletteGallery,
        group: copy.paletteGroupGallery,
        keywords: 'landscape mountains hills nature travel scotland',
        icon: <Camera size={15} strokeWidth={1.6} />,
        run: () => go('/gallery?filter=Landscape'),
      },
      {
        id: 'cat-portrait',
        label: `${copy.paletteFilterPrefix} ${choiceLabel(copy, 'photo', 'Portrait')}`,
        hint: copy.paletteGallery,
        group: copy.paletteGroupGallery,
        keywords: 'portrait people editorial studio',
        icon: <Camera size={15} strokeWidth={1.6} />,
        run: () => go('/gallery?filter=Portrait'),
      },
      {
        id: 'cat-macro',
        label: `${copy.paletteFilterPrefix} ${choiceLabel(copy, 'photo', 'Macro')}`,
        hint: copy.paletteGallery,
        group: copy.paletteGroupGallery,
        keywords: 'macro flowers insects closeup',
        icon: <Camera size={15} strokeWidth={1.6} />,
        run: () => go('/gallery?filter=Macro'),
      },
      {
        id: 'cat-wildlife',
        label: `${copy.paletteFilterPrefix} ${choiceLabel(copy, 'photo', 'Wildlife')}`,
        hint: copy.paletteGallery,
        group: copy.paletteGroupGallery,
        keywords: 'wildlife birds animals owl robin frog',
        icon: <Camera size={15} strokeWidth={1.6} />,
        run: () => go('/gallery?filter=Wildlife'),
      },
      {
        id: 'cat-architecture',
        label: `${copy.paletteFilterPrefix} ${choiceLabel(copy, 'photo', 'Architecture')}`,
        hint: copy.paletteGallery,
        group: copy.paletteGroupGallery,
        keywords: 'architecture buildings urban street bridge castle',
        icon: <Camera size={15} strokeWidth={1.6} />,
        run: () => go('/gallery?filter=Architecture'),
      },
      {
        id: 'cat-product',
        label: `${copy.paletteFilterPrefix} ${choiceLabel(copy, 'photo', 'Product & Still Life')}`,
        hint: copy.paletteGallery,
        group: copy.paletteGroupGallery,
        keywords: 'product still life cars automotive studio',
        icon: <Camera size={15} strokeWidth={1.6} />,
        run: () => go('/gallery?filter=Product%20%26%20Still%20Life'),
      },
      {
        id: 'act-email',
        label: copied ? copy.paletteCopied : `${copy.paletteCopyEmail} (${email})`,
        hint: copy.paletteClipboard,
        group: copy.paletteGroupActions,
        keywords: 'copy email address mail',
        icon: copied ? <Check size={15} strokeWidth={1.8} style={{ color: '#4fd1c5' }} /> : <Copy size={15} strokeWidth={1.6} />,
        run: () => {
          navigator.clipboard?.writeText(email).catch(() => {})
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
        },
      },
    ]
  }, [copied, email, router, copy])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      a =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.includes(q)
    )
  }, [actions, query])

  useEffect(() => {
    setActiveIdx(0)
  }, [query, open])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(prev => !prev)
        return
      }
      if (!open) return
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx(i => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx(i => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault()
        filtered[activeIdx].run()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, activeIdx])

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  const groups = useMemo(() => {
    const map = new Map<string, PaletteAction[]>()
    for (const item of filtered) {
      const list = map.get(item.group) || []
      list.push(item)
      map.set(item.group, list)
    }
    return Array.from(map.entries())
  }, [filtered])

  let flatIndex = -1

  return (
    <>
      {/* Subtle floating trigger pill in bottom-right */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={copy.paletteOpenLabel}
        className="floating-tool"
        style={{
          position: 'fixed',
          bottom: '22px',
          right: '22px',
          zIndex: 90,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '9px 14px',
          borderRadius: '999px',
          background: 'rgba(18, 15, 13, 0.78)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(226, 226, 226, 0.16)',
          color: '#d0cbc5',
          fontFamily: 'Geist Mono, monospace',
          fontSize: '11px',
          letterSpacing: '0.6px',
          cursor: 'pointer',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.42)',
          transition: 'border-color 0.2s ease, transform 0.2s ease, color 0.2s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(255, 95, 126, 0.5)'
          e.currentTarget.style.color = '#faf9f6'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(226, 226, 226, 0.16)'
          e.currentTarget.style.color = '#d0cbc5'
          e.currentTarget.style.transform = ''
        }}
      >
        <Command size={12} strokeWidth={1.8} style={{ color: '#ff5f7e' }} />
        <span>K</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            background: 'rgba(12, 10, 9, 0.72)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '12vh 16px 24px',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: 'min(580px, 100%)',
              background: 'rgba(22, 19, 17, 0.96)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderRadius: '16px',
              boxShadow: '0 28px 80px rgba(0, 0, 0, 0.65)',
              overflow: 'hidden',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            {/* Search bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 20px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <Search size={17} style={{ color: '#ff5f7e', flexShrink: 0 }} strokeWidth={1.8} />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={copy.palettePlaceholder}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#faf9f6',
                  fontSize: '15px',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              />
              <kbd
                style={{
                  fontSize: '10px',
                  fontFamily: 'Geist Mono, monospace',
                  color: '#8e8983',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '5px',
                  padding: '3px 7px',
                }}
              >
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '10px' }}>
              {groups.length === 0 ? (
                <div style={{ padding: '28px 16px', textAlign: 'center', color: '#8e8983', fontSize: '14px' }}>
                  {copy.paletteEmpty}
                </div>
              ) : (
                groups.map(([groupName, groupItems]) => (
                  <div key={groupName} style={{ marginBottom: '10px' }}>
                    <div
                      style={{
                        fontSize: '10px',
                        letterSpacing: '1.8px',
                        textTransform: 'uppercase',
                        color: '#7c7771',
                        padding: '6px 12px',
                      }}
                    >
                      {groupName}
                    </div>
                    {groupItems.map(item => {
                      flatIndex += 1
                      const idx = flatIndex
                      const isActive = idx === activeIdx
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={item.run}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '12px',
                            padding: '10px 12px',
                            borderRadius: '10px',
                            border: 'none',
                            cursor: 'pointer',
                            textAlign: 'left',
                            background: isActive ? 'rgba(255, 95, 126, 0.14)' : 'transparent',
                            color: isActive ? '#faf9f6' : '#c9c4be',
                            transition: 'background 0.14s ease, color 0.14s ease',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '11px', fontSize: '14px' }}>
                            <span style={{ color: isActive ? '#ff5f7e' : '#8e8983', display: 'inline-flex' }}>
                              {item.icon}
                            </span>
                            {item.label}
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#7c7771', fontFamily: 'Geist Mono, monospace' }}>
                            {item.hint}
                            {isActive && <ArrowRight size={12} style={{ color: '#ff5f7e' }} />}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 16px',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                fontSize: '11px',
                color: '#7c7771',
                fontFamily: 'Geist Mono, monospace',
              }}
            >
              <span>{copy.paletteHelp}</span>
              <span>Ctrl / ⌘ + K</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
