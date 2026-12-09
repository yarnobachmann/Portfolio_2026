'use client'

import { useCopy } from './CopyProvider'
import { useEffect, useState } from 'react'
import styles from './NowBento.module.css'
import type { CMSHomepage } from '@/lib/cms/homepage'

export function NowBento({ homepage }: { homepage?: CMSHomepage }) {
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
            hour12: false,
          }).format(now)
        )
      } catch {
        setNlTime('--:--')
      }
    }
    fmt()
    const id = setInterval(fmt, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{copy.nowTitle}</h2>
      <div className={styles.columns}>
        <div>
          <h3>{copy.nowClockLabel}</h3>
          <p className={styles.time}>{nlTime || '00:00'}</p>
          <p className={styles.note}>{availabilityLabel} · {locationNote}</p>
        </div>
        <div>
          <h3>{copy.nowBuildingLabel}</h3>
          <p className={styles.main}>{buildingTitle}</p>
          <p className={styles.stack}>{buildingStack.join(' · ')}</p>
        </div>
        <div>
          <h3>{copy.nowShootingLabel}</h3>
          <p className={styles.main}>{shootingTitle}</p>
          <p className={styles.note}>{shootingNote}</p>
        </div>
      </div>
    </section>
  )
}
