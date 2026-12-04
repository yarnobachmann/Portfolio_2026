'use client'

import { choiceLabel } from '@/lib/labels'
import { useCopy } from './CopyProvider'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import PageHeader from './PageHeader'
import WallBanner from './WallBanner'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Expand, X, ChevronLeft, ChevronRight, Camera, Aperture, Timer, Gauge, Check } from 'lucide-react'
import type { CMSPhoto } from '@/lib/cms/gallery'
import type { CMSGallerySettings } from '@/lib/cms/gallery-settings'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function GalleryPhoto({
  photo,
  featured,
  onOpen,
}: {
  photo: CMSPhoto
  featured?: boolean
  onOpen: (rect: DOMRect | null) => void
}) {
  const copy = useCopy()
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const isFeature = featured ?? photo.featured
  const naturalRatio =
    photo.image?.width && photo.image.height
      ? Math.max(0.62, Math.min(1.78, photo.image.width / photo.image.height))
      : 4 / 3
  const uniquePalette = photo.palette ? Array.from(new Set(photo.palette)) : []

  const handleOpen = () => {
    onOpen(cardRef.current?.getBoundingClientRect() ?? null)
  }

  return (
    <div
      ref={cardRef}
      className="gallery-photo interactive-card tilt-lift"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleOpen}
      style={{
        position: 'relative',
        borderRadius: '10px',
        overflow: 'hidden',
        cursor: 'pointer',
        width: '100%',
        aspectRatio: `${naturalRatio}`,
        breakInside: 'avoid',
        marginBottom: '16px',
        display: 'block',
        border: `1px solid ${hovered ? 'rgba(255,255,255,0.28)' : 'rgba(226,226,226,0.1)'}`,
        transition: 'transform 0.3s ease, border-color 0.22s ease, box-shadow 0.3s ease',
        transform: hovered ? 'translateY(-4px) scale(1.012)' : 'scale(1)',
        boxShadow: hovered ? 'rgba(0,0,0,0.44) 0px 18px 44px, rgba(255,95,126,0.13) 0 0 42px' : 'rgba(0,0,0,0.15) 0px 4px 14px',
        willChange: 'transform',
        background: photo.image?.blurDataURL
          ? `url(${photo.image.blurDataURL}) center / cover no-repeat`
          : '#120f0d',
      }}
    >
      {photo.image?.url && (
        <img
          src={photo.image.thumbnailUrl || photo.image.url}
          loading={isFeature ? 'eager' : 'lazy'}
          decoding="async"
          alt={photo.image.alt || photo.title}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}

      <div style={{
        position: 'absolute', inset: 0,
        background: hovered
          ? 'linear-gradient(to top, rgba(18,15,13,0.78) 0%, rgba(18,15,13,0.14) 48%, rgba(18,15,13,0) 100%)'
          : 'linear-gradient(to top, rgba(18,15,13,0.58) 0%, transparent 58%)',
        transition: 'background 0.28s ease',
      }} />

      {isFeature && (
        <div className="accent-chip" style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '10px', letterSpacing: '1.8px', textTransform: 'uppercase', color: '#ffb35c', borderRadius: '4px', padding: '3px 8px', fontFamily: 'DM Sans, sans-serif' }}>
          {copy.galleryFeaturedLabel}
        </div>
      )}

      {/* Mini color palette dots on hover */}
      {uniquePalette.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            display: 'flex',
            gap: '4px',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(-4px)',
            transition: 'opacity 0.22s ease, transform 0.22s ease',
          }}
        >
          {uniquePalette.slice(0, 4).map((hex, idx) => (
            <span
              key={`${hex}-${idx}`}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: hex,
                border: '1px solid rgba(255,255,255,0.45)',
                boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
              }}
            />
          ))}
        </div>
      )}

      <div style={{ position: 'absolute', bottom: '18px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', opacity: hovered ? 1 : 0.88, transition: 'opacity 0.22s ease' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '10px', letterSpacing: '1.8px', textTransform: 'uppercase', color: '#c96a78', fontFamily: 'DM Sans, sans-serif' }}>
            {choiceLabel(copy, 'photo', photo.filter)}
          </span>
          <span style={{ fontSize: '16px', fontWeight: 500, color: '#faf9f6', fontFamily: 'DM Sans, sans-serif', letterSpacing: '-0.2px' }}>
            {photo.title}
          </span>
          {photo.image?.alt && (
            <span style={{ fontSize: '12px', color: '#aaa7a3', fontFamily: 'DM Sans, sans-serif', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={10} style={{ color: '#aaa7a3', flexShrink: 0 }} />
              {photo.image.alt}
            </span>
          )}
        </div>
        <div
          style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.13)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: hovered ? 1 : 0, transition: 'opacity 0.22s ease', border: '1px solid rgba(255,255,255,0.16)', flexShrink: 0 }}
          onClick={(e) => { e.stopPropagation(); handleOpen() }}
        >
          <Expand size={15} style={{ color: '#faf9f6' }} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  )
}

export default function GalleryPage({ photos: cmsPhotos, settings }: { photos?: CMSPhoto[]; settings?: CMSGallerySettings }) {
  const copy = useCopy()
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxPhoto, setLightboxPhoto] = useState<CMSPhoto | null>(null)
  const [originRect, setOriginRect] = useState<DOMRect | null>(null)
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const lbContentRef = useRef<HTMLDivElement>(null)
  const lbBackdropRef = useRef<HTMLDivElement>(null)
  const { isMobile, px } = useBreakpoint()
  // A picture uploaded in the admin still wins; the old stock banner does not.
  const heroBg = settings?.heroImage && !settings.heroImage.endsWith('/galleryhero.png') ? settings.heroImage : null

  const photos = cmsPhotos ?? []
  const availableFilters = new Set(photos.map(photo => photo.filter))
  const filters = ['All', 'Landscape', 'Portrait', 'Architecture', 'Macro', 'Product & Still Life', 'Wildlife', 'Urban', 'Nature']
    .filter(filter => filter === 'All' || availableFilters.has(filter))
  const filtered = activeFilter === 'All' ? photos : photos.filter(p => p.filter === activeFilter)

  // Support deep linking via ?filter=Category (used by Command Palette)
  useEffect(() => {
    if (typeof window === 'undefined') return
    const qf = new URLSearchParams(window.location.search).get('filter')
    if (qf && filters.includes(qf)) {
      setActiveFilter(qf)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const filteredRef = useRef(filtered)
  filteredRef.current = filtered

  const lbIndex = lightboxPhoto ? filtered.findIndex(p => p.id === lightboxPhoto.id) : -1

  // Shared-element GSAP morph animation when opening lightbox from a card
  useEffect(() => {
    if (!lightboxPhoto || !lbContentRef.current) return
    const el = lbContentRef.current
    const backdrop = lbBackdropRef.current
    if (backdrop) {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.24, ease: 'power2.out' })
    }
    if (originRect) {
      const targetRect = el.getBoundingClientRect()
      const dx = (originRect.left + originRect.width / 2) - (targetRect.left + targetRect.width / 2)
      const dy = (originRect.top + originRect.height / 2) - (targetRect.top + targetRect.height / 2)
      const sx = Math.max(0.25, Math.min(1, originRect.width / Math.max(1, targetRect.width)))
      const sy = Math.max(0.25, Math.min(1, originRect.height / Math.max(1, targetRect.height)))
      const s = Math.min(sx, sy)
      gsap.fromTo(
        el,
        { x: dx, y: dy, scale: s, opacity: 0.4 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.42, ease: 'power3.out' }
      )
    } else {
      gsap.fromTo(
        el,
        { scale: 0.94, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }
      )
    }
  }, [lightboxPhoto?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const closeLightbox = () => {
    setLightboxPhoto(null)
    setOriginRect(null)
  }

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxPhoto) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeLightbox(); return }
      const idx = filteredRef.current.findIndex(p => p.id === lightboxPhoto.id)
      const list = filteredRef.current
      if (e.key === 'ArrowLeft' && idx > 0) {
        setOriginRect(null)
        setLightboxPhoto(list[idx - 1])
      }
      if (e.key === 'ArrowRight' && idx < list.length - 1) {
        setOriginRect(null)
        setLightboxPhoto(list[idx + 1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxPhoto])

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightboxPhoto ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightboxPhoto])

  useGSAP(() => {
    const tl = gsap.timeline()
  }, { scope: containerRef })

  useGSAP(() => {
    const visibleCards = containerRef.current?.querySelectorAll('.gallery-photo')
    if (!visibleCards?.length) return
    gsap.fromTo(Array.from(visibleCards).slice(0, 12),
      { y: 38, opacity: 0, scale: 0.955 },
      { y: 0, opacity: 1, scale: 1, stagger: { each: 0.06, from: 'start' }, duration: 0.62, ease: 'power3.out' }
    )
  }, { scope: containerRef, dependencies: [activeFilter], revertOnUpdate: true })

  const iconBtn: React.CSSProperties = {
    width: '40px', height: '40px', borderRadius: '50%',
    background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.16)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', color: '#faf9f6', flexShrink: 0,
    transition: 'background 0.18s ease',
  }

  const copySwatch = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {})
    setCopiedHex(hex)
    setTimeout(() => setCopiedHex(prev => (prev === hex ? null : prev)), 1400)
  }

  return (
    <div ref={containerRef} style={{ minHeight: '100vh' }}>

      <PageHeader edit="gallery-settings__heroImage,gallery-settings__statLabel" eyebrow={settings?.heroEyebrow || 'Photography'} title={settings?.heroTitle || 'Gallery'}
        intro={settings?.heroSubtitle || 'Landscapes, portraits and moments from the Netherlands and beyond.'}
        count={photos.length} countLabel={settings?.statLabel || 'Total photos'} image={heroBg}
        backdrop={heroBg ? undefined : <WallBanner images={photos.slice(0, 36).map(p => p.image?.thumbnailUrl || p.image?.url).filter((url): url is string => Boolean(url))} />} />

      {/* Filters */}
      <div style={{ padding: `28px ${px}`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(226,226,226,0.06)' }}>
        {filters.map(f => (
          <button
            key={f}
            className="filter-btn"
            aria-pressed={activeFilter === f}
            onClick={() => setActiveFilter(f)}
            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: activeFilter === f ? 500 : 400, borderRadius: '50px', padding: '7px 18px', cursor: 'pointer', background: activeFilter === f ? 'var(--accent)' : 'rgba(255,255,255,0.075)', color: activeFilter === f ? '#faf9f6' : '#aaa7a3', border: activeFilter === f ? 'none' : '1px solid rgba(226,226,226,0.16)', transition: 'all 0.2s ease', boxShadow: activeFilter === f ? 'rgba(255,95,126,0.24) 0 10px 28px' : 'none' }}
            onMouseEnter={e => { if (activeFilter !== f) e.currentTarget.style.color = '#afaeac' }}
            onMouseLeave={e => { if (activeFilter !== f) e.currentTarget.style.color = '#aaa7a3' }}
          >
            {choiceLabel(copy, 'photo', f)}
          </button>
        ))}
        <span style={{ fontSize: '12px', color: '#7c7771', letterSpacing: '1.4px', textTransform: 'uppercase', fontFamily: 'DM Sans, sans-serif', marginLeft: 'auto' }}>
          {filtered.length} {filtered.length === 1 ? copy.galleryCountOne : copy.galleryCountMany}
        </span>
      </div>

      {/* True Masonry Layout (zero vertical gaps between mixed orientations) */}
      <div style={{ padding: `40px ${px} 80px` }}>
        <div data-edit="link:/edit/list/gallery"
          className="gallery-grid"
          style={{
            columnCount: isMobile ? 1 : 3,
            columnGap: '16px',
          }}
        >
          {filtered.map((photo) => (
            <GalleryPhoto
              key={`${activeFilter}-${photo.id}`}
              photo={photo}
              featured={photo.featured}
              onOpen={(rect) => {
                setOriginRect(rect)
                setLightboxPhoto(photo)
              }}
            />
          ))}
        </div>
      </div>

      {photos.length === 0 && <p style={{ padding: `0 ${px} 80px`, color: '#aaa7a3' }}>{copy.galleryEmptyLabel}</p>}

      {/* Lightbox with Shared-Element Morph, EXIF Viewfinder HUD & Color Palette */}
      {lightboxPhoto && (
        <div
          ref={lbBackdropRef}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(14,12,10,0.92)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000,
            cursor: 'pointer',
            padding: '24px 16px',
          }}
          onClick={closeLightbox}
        >
          <div
            ref={lbContentRef}
            style={{ position: 'relative', cursor: 'default', maxWidth: '92vw', maxHeight: '92vh' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close */}
            <button
              aria-label={copy.galleryCloseLabel}
              style={{ ...iconBtn, position: 'absolute', top: '-50px', right: '0' }}
              onClick={closeLightbox}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.16)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)' }}
            >
              <X size={17} strokeWidth={1.5} />
            </button>

            {/* Prev */}
            {lbIndex > 0 && (
              <button
                aria-label={copy.galleryPreviousLabel}
                style={{ ...iconBtn, position: 'absolute', top: '44%', left: isMobile ? '8px' : '-56px', transform: 'translateY(-50%)', zIndex: 2 }}
                onClick={() => { setOriginRect(null); setLightboxPhoto(filtered[lbIndex - 1]) }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.16)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)' }}
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
            )}

            {/* Next */}
            {lbIndex < filtered.length - 1 && (
              <button
                aria-label={copy.galleryNextLabel}
                style={{ ...iconBtn, position: 'absolute', top: '44%', right: isMobile ? '8px' : '-56px', transform: 'translateY(-50%)', zIndex: 2 }}
                onClick={() => { setOriginRect(null); setLightboxPhoto(filtered[lbIndex + 1]) }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.16)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)' }}
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            )}

            {/* Image */}
            {lightboxPhoto.image?.url ? (
              <img
                src={lightboxPhoto.image.url}
                alt={lightboxPhoto.image.alt || lightboxPhoto.title}
                style={{
                  display: 'block',
                  maxWidth: '88vw',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  borderRadius: '10px',
                  boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
                  background: lightboxPhoto.image.blurDataURL
                    ? `url(${lightboxPhoto.image.blurDataURL}) center / cover no-repeat`
                    : '#12100e',
                }}
              />
            ) : (
              <div style={{
                width: 'min(680px, 88vw)', height: 'min(520px, 60vh)',
                background: '#120f0d',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: '13px', color: '#7c7771', fontFamily: 'DM Sans, sans-serif' }}>{copy.galleryMissingLabel}</span>
              </div>
            )}

            {/* Info bar + Camera Viewfinder EXIF HUD + Auto Color Palette */}
            <div style={{ padding: '16px 4px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontSize: '10px', letterSpacing: '1.8px', textTransform: 'uppercase', color: '#c96a78', fontFamily: 'DM Sans, sans-serif' }}>
                    {choiceLabel(copy, 'photo', lightboxPhoto.filter)}
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: 500, color: '#faf9f6', fontFamily: 'DM Sans, sans-serif', letterSpacing: '-0.3px' }}>
                    {lightboxPhoto.title}
                  </span>
                </div>

                {/* Color Palette Swatches */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {lightboxPhoto.palette && lightboxPhoto.palette.length > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {Array.from(new Set(lightboxPhoto.palette)).map((hex, idx) => {
                        const isCopied = copiedHex === hex
                        return (
                          <button
                            key={`${hex}-${idx}`}
                            type="button"
                            title={`Copy ${hex}`}
                            onClick={() => copySwatch(hex)}
                            style={{
                              width: '22px',
                              height: '22px',
                              borderRadius: '50%',
                              background: hex,
                              border: isCopied ? '2px solid #faf9f6' : '1.5px solid rgba(255,255,255,0.35)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: 0,
                              transition: 'transform 0.16s ease',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.16)' }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
                          >
                            {isCopied && <Check size={11} style={{ color: '#faf9f6', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))' }} />}
                          </button>
                        )
                      })}
                      {copiedHex && (
                        <span style={{ fontSize: '11px', color: '#4fd1c5', fontFamily: 'Geist Mono, monospace' }}>
                          {copiedHex}
                        </span>
                      )}
                    </div>
                  )}
                  <span style={{ fontSize: '12px', color: '#7c7771', fontFamily: 'Geist Mono, monospace', letterSpacing: '0.5px' }}>
                    {lbIndex + 1} / {filtered.length}
                  </span>
                </div>
              </div>

              {/* Camera Viewfinder EXIF HUD */}
              {lightboxPhoto.exif && (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '9px 14px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontFamily: 'Geist Mono, monospace',
                    fontSize: '11px',
                    color: '#c9c4be',
                    letterSpacing: '0.4px',
                  }}
                >
                  {lightboxPhoto.exif.camera && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#faf9f6' }}>
                      <Camera size={12} style={{ color: '#ff5f7e' }} strokeWidth={1.7} />
                      {lightboxPhoto.exif.camera}
                    </span>
                  )}
                  {lightboxPhoto.exif.focalLength && (
                    <span>{lightboxPhoto.exif.focalLength}</span>
                  )}
                  {lightboxPhoto.exif.aperture && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Aperture size={12} style={{ color: '#8e8983' }} strokeWidth={1.7} />
                      {lightboxPhoto.exif.aperture}
                    </span>
                  )}
                  {lightboxPhoto.exif.shutter && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Timer size={12} style={{ color: '#8e8983' }} strokeWidth={1.7} />
                      {lightboxPhoto.exif.shutter}
                    </span>
                  )}
                  {lightboxPhoto.exif.iso && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Gauge size={12} style={{ color: '#8e8983' }} strokeWidth={1.7} />
                      {lightboxPhoto.exif.iso}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
