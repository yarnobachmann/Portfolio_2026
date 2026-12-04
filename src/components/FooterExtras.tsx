'use client'

import { useEffect, useState } from 'react'

/** The local time where I am, so visitors know whether I am awake (I probably am: I work at night). */
export default function FooterExtras({ location }: { location?: string }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Amsterdam' }).format(new Date()))
    tick()
    const timer = setInterval(tick, 15_000)
    return () => clearInterval(timer)
  }, [])

  return <p><b>{time || '--:--'}</b>{location}</p>
}
