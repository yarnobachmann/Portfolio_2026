'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { CMSExperience } from '@/lib/cms/experience'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function ExperienceTimeline({
  eyebrow,
  title,
  items,
  px,
  isMobile,
}: {
  eyebrow?: string
  title?: string
  items: CMSExperience[]
  px: string
  isMobile: boolean
}) {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const line = sectionRef.current?.querySelector('.timeline-progress')
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      )
    }

    const cards = sectionRef.current?.querySelectorAll('.timeline-item')
    if (cards?.length) {
      gsap.from(cards, {
        y: 26,
        opacity: 0,
        stagger: 0.14,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      })
    }
  }, { scope: sectionRef })

  if (!items.length) return null

  return (
    <section
      ref={sectionRef}
      style={{
        padding: `0 ${px} ${isMobile ? '64px' : '96px'}`,
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      <div style={{ marginBottom: '40px' }}>
        <div
          style={{
            fontSize: '11px',
            letterSpacing: '2.4px',
            textTransform: 'uppercase',
            color: '#c96a78',
            fontFamily: 'DM Sans, sans-serif',
            marginBottom: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span style={{ width: '32px', height: '1px', background: '#c96a78', display: 'inline-block' }} />
          {eyebrow || 'Journey'}
        </div>
        <h2
          style={{
            fontSize: 'clamp(30px, 3.4vw, 46px)',
            fontWeight: 400,
            color: '#faf9f6',
            fontFamily: 'DM Sans, sans-serif',
            letterSpacing: '-0.8px',
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          {title || 'Experience & education'}
        </h2>
      </div>

      <div style={{ position: 'relative', paddingLeft: isMobile ? '28px' : '44px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {/* Static track */}
        <div
          style={{
            position: 'absolute',
            left: isMobile ? '8px' : '14px',
            top: '8px',
            bottom: '8px',
            width: '2px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '2px',
          }}
        />
        {/* Scroll-scrubbed progress bar */}
        <div
          className="timeline-progress"
          style={{
            position: 'absolute',
            left: isMobile ? '8px' : '14px',
            top: '8px',
            bottom: '8px',
            width: '2px',
            transformOrigin: 'top center',
            background: 'linear-gradient(to bottom, #ff5f7e, #4fd1c5)',
            boxShadow: '0 0 14px rgba(255,95,126,0.55)',
            borderRadius: '2px',
          }}
        />

        {items.map(item => (
          <div
            key={item.id}
            className="timeline-item interactive-card"
            style={{
              position: 'relative',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(226,226,226,0.1)',
              borderRadius: 'var(--radius)',
              padding: isMobile ? '20px 20px' : '26px 30px',
            }}
          >
            {/* Node dot */}
            <span
              style={{
                position: 'absolute',
                left: isMobile ? '-25px' : '-36px',
                top: '28px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: '#120f0d',
                border: '2px solid #ff5f7e',
                boxShadow: '0 0 12px rgba(255,95,126,0.6)',
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
              <div style={{ fontSize: '19px', fontWeight: 500, color: '#faf9f6', fontFamily: 'DM Sans, sans-serif', letterSpacing: '-0.3px' }}>
                {item.role}
              </div>
              <span style={{ fontSize: '12px', fontFamily: 'Geist Mono, monospace', color: '#c96a78' }}>
                {item.period}
              </span>
            </div>
            <div style={{ fontSize: '13px', color: '#aaa7a3', fontFamily: 'DM Sans, sans-serif', marginBottom: item.description ? '10px' : 0 }}>
              {item.company}
            </div>
            {item.description && (
              <p style={{ fontSize: '14px', color: '#8e8983', lineHeight: 1.65, fontFamily: 'DM Sans, sans-serif', margin: 0 }}>
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
