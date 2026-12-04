'use client'

import { useCopy } from './CopyProvider'
import { useEffect, useState } from 'react'
import { Clock, Code2, Camera, MapPin } from 'lucide-react'
import type { CMSHomepage } from '@/lib/cms/homepage'

export function NowBento({ homepage, px, isMobile }: { homepage?: CMSHomepage; px: string; isMobile: boolean }) {
  const copy = useCopy()
  const [nlTime, setNlTime] = useState<string>('')

  if (homepage?.nowEnabled === false) return null

  const availabilityLabel = homepage?.nowAvailabilityLabel || 'Available'
  const locationNote = homepage?.nowLocationNote || 'Open for freelance & internships'
  const buildingTitle = homepage?.nowBuildingTitle || 'Full-stack Next.js apps & interactive editorial UI'
  const buildingStack = (homepage?.nowBuildingStack || 'Next.js, TypeScript, GSAP, Payload CMS')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
  const shootingTitle = homepage?.nowShootingTitle || 'Landscapes, macro, wildlife & moody portraits'
  const shootingNote = homepage?.nowShootingNote || '111 curated RAW & graded frames across 6 series'

  useEffect(() => {
    const fmt = () => {
      try {
        const now = new Date()
        setNlTime(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Europe/Amsterdam',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }).format(now)
        )
      } catch {
        setNlTime('--:--:--')
      }
    }
    fmt()
    const id = setInterval(fmt, 1000)
    return () => clearInterval(id)
  }, [])

  const cardStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.035)',
    border: '1px solid rgba(226,226,226,0.1)',
    borderRadius: 'var(--radius)',
    padding: '24px 26px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '14px',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
  }

  return (
    <section
      style={{
        padding: `0 ${px} ${isMobile ? '56px' : '76px'}`,
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          fontSize: '11px',
          letterSpacing: '2.4px',
          textTransform: 'uppercase',
          color: '#c96a78',
          fontFamily: 'DM Sans, sans-serif',
          marginBottom: '18px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <span style={{ width: '32px', height: '1px', background: '#c96a78', display: 'inline-block' }} />
        {copy.nowTitle}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: '18px',
        }}
      >
        {/* Live NL Time & Availability */}
        <div className="interactive-card" style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '11px', letterSpacing: '1.6px', textTransform: 'uppercase', color: '#aaa7a3', fontFamily: 'DM Sans, sans-serif' }}>
              <Clock size={13} style={{ color: '#ff5f7e' }} />
              {copy.nowClockLabel}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#4fd1c5', fontFamily: 'Geist Mono, monospace' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4fd1c5', boxShadow: '0 0 10px #4fd1c5' }} />
              {availabilityLabel}
            </span>
          </div>
          <div style={{ fontSize: '34px', fontWeight: 400, color: '#faf9f6', fontFamily: 'Geist Mono, monospace', letterSpacing: '-1px', lineHeight: 1.1 }}>
            {nlTime || '00:00:00'}
          </div>
          <div style={{ fontSize: '13px', color: '#8e8983', fontFamily: 'DM Sans, sans-serif', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={12} style={{ color: '#c96a78' }} />
            {locationNote}
          </div>
        </div>

        {/* Currently Building */}
        <div className="interactive-card" style={cardStyle}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '11px', letterSpacing: '1.6px', textTransform: 'uppercase', color: '#aaa7a3', fontFamily: 'DM Sans, sans-serif' }}>
            <Code2 size={13} style={{ color: '#4fd1c5' }} />
            {copy.nowBuildingLabel}
          </span>
          <div style={{ fontSize: '19px', fontWeight: 500, color: '#faf9f6', fontFamily: 'DM Sans, sans-serif', letterSpacing: '-0.3px', lineHeight: 1.3 }}>
            {buildingTitle}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {buildingStack.map(t => (
              <span key={t} style={{ fontSize: '11px', fontFamily: 'Geist Mono, monospace', color: '#c9c4be', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', padding: '3px 8px' }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Currently Shooting */}
        <div className="interactive-card" style={cardStyle}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '11px', letterSpacing: '1.6px', textTransform: 'uppercase', color: '#aaa7a3', fontFamily: 'DM Sans, sans-serif' }}>
            <Camera size={13} style={{ color: '#ffb35c' }} />
            {copy.nowShootingLabel}
          </span>
          <div style={{ fontSize: '19px', fontWeight: 500, color: '#faf9f6', fontFamily: 'DM Sans, sans-serif', letterSpacing: '-0.3px', lineHeight: 1.3 }}>
            {shootingTitle}
          </div>
          <div style={{ fontSize: '13px', color: '#8e8983', fontFamily: 'DM Sans, sans-serif' }}>
            {shootingNote}
          </div>
        </div>
      </div>
    </section>
  )
}
