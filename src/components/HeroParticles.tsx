'use client'

import { useCopy } from './CopyProvider'
import { useEffect, useState } from 'react'

type PoolItem = { text: string; mono: boolean; accent: boolean }

type ParticleItem = PoolItem & { x: string; y: string; sz: number; dur: number; delay: number }

// Estimate pixel bounding box for a particle given viewport dimensions
function particleRect(text: string, sz: number, mono: boolean, xPct: number, yPct: number, vw: number, vh: number) {
  const charW = mono ? sz * 0.62 : sz * 0.55
  return {
    x: xPct / 100 * vw,
    y: yPct / 100 * vh,
    w: text.length * charW + 6,
    h: sz * 1.55,
  }
}

function overlaps(a: ReturnType<typeof particleRect>, b: ReturnType<typeof particleRect>, gap: number) {
  return !(a.x + a.w + gap < b.x || b.x + b.w + gap < a.x ||
           a.y + a.h + gap < b.y || b.y + b.h + gap < a.y)
}

function buildParticles(pool: PoolItem[], count: number, vw: number, vh: number): ParticleItem[] {
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  const result: ParticleItem[] = []
  const placed: ReturnType<typeof particleRect>[] = []
  const GAP = 18      // minimum pixel gap between any two particles
  const MAX_TRIES = 120

  for (const item of shuffled) {
    if (result.length >= count) break

    const roll = Math.random()
    const sz = roll < 0.6  ? 9  + Math.floor(Math.random() * 3)
             : roll < 0.85 ? 12 + Math.floor(Math.random() * 3)
             : 15 + Math.floor(Math.random() * 4)

    for (let t = 0; t < MAX_TRIES; t++) {
      let xPct: number, yPct: number
      // Avoid bottom-left quadrant where the hero title lives
      do {
        xPct = 3  + Math.random() * 91
        yPct = 5  + Math.random() * 88
      } while (yPct > 62 && xPct < 44)

      const rect = particleRect(item.text, sz, item.mono, xPct, yPct, vw, vh)

      // Skip if the particle would overflow the right edge
      if (rect.x + rect.w > vw * 0.97) continue

      if (!placed.some(r => overlaps(r, rect, GAP))) {
        result.push({
          ...item,
          x:     `${xPct.toFixed(1)}%`,
          y:     `${yPct.toFixed(1)}%`,
          sz,
          dur:   3.8 + Math.random() * 2.4,
          delay: Math.random() * 5.0,
        })
        placed.push(rect)
        break
      }
    }
    // If no valid spot found after MAX_TRIES, skip this item
  }

  return result
}

const PARTICLE_COUNT = 24

export default function HeroParticles() {
  const copy = useCopy()
  const [items, setItems] = useState<ParticleItem[]>([])

  // Randomise client-side with actual viewport dimensions to drive collision detection
  useEffect(() => {
    const words = (text: string) => text.split('\n').map(word => word.trim()).filter(Boolean)
    const highlight = new Set(words(copy.heroFloatingHighlight))
    const pool = [
      ...words(copy.heroFloatingCode).map(text => ({ text, mono: true, accent: highlight.has(text) })),
      ...words(copy.heroFloatingPhoto).map(text => ({ text, mono: false, accent: highlight.has(text) })),
    ]
    setItems(buildParticles(pool, PARTICLE_COUNT, window.innerWidth, window.innerHeight))
  }, [copy])

  return (
    <div
      className="hero-wolf"
      style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none' }}
    >
      {items.map(({ text, x, y, sz, accent, mono, dur, delay }, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: x,
            top: y,
            animation: `${accent ? 'hpFloatAccent' : 'hpFloat'} ${dur.toFixed(2)}s ease-in-out infinite`,
            animationDelay: `${delay.toFixed(2)}s`,
            animationFillMode: 'backwards',
            pointerEvents: 'auto',
            cursor: 'default',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget
            el.style.animationPlayState = 'paused'
            el.style.opacity = '1'
            el.style.transform = 'scale(1.28) translateY(-3px)'
            el.style.textShadow = accent
              ? '0 0 16px rgba(201,106,120,0.95), 0 0 32px rgba(201,106,120,0.4)'
              : '0 0 14px rgba(250,249,246,0.7), 0 0 28px rgba(250,249,246,0.22)'
            el.style.zIndex = '8'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget
            el.style.opacity = ''
            el.style.transform = ''
            el.style.textShadow = ''
            el.style.zIndex = ''
            el.style.animationPlayState = ''
          }}
        >
          <span style={{
            fontSize: `${sz}px`,
            fontFamily: mono ? "'Geist Mono','Courier New',monospace" : "'DM Sans',sans-serif",
            color: accent ? '#c96a78' : '#faf9f6',
            letterSpacing: mono ? '-0.3px' : '0px',
            whiteSpace: 'nowrap',
            userSelect: 'none',
            display: 'inline-block',
          }}>
            {text}
          </span>
        </span>
      ))}
    </div>
  )
}
