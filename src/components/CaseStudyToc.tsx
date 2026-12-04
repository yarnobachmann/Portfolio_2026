'use client'

import { useCopy } from './CopyProvider'
import { useEffect, useState } from 'react'

type TocEntry = { id: string; title: string }

export function CaseStudyToc({
  entries,
  className,
  eyebrowClassName,
}: {
  entries: TocEntry[]
  className?: string
  eyebrowClassName?: string
}) {
  const copy = useCopy()
  const [activeId, setActiveId] = useState(entries[0]?.id ?? '')

  useEffect(() => {
    if (!entries.length) return
    const observer = new IntersectionObserver(
      observed => {
        const visible = observed
          .filter(o => o.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 }
    )

    for (const entry of entries) {
      const el = document.getElementById(entry.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [entries])

  return (
    <nav className={className} aria-label="Article contents">
      <p className={eyebrowClassName}>{copy.projectTocTitle}</p>
      <ol>
        {entries.map(entry => {
          const isActive = entry.id === activeId
          return (
            <li key={entry.id}>
              <a
                href={`#${entry.id}`}
                style={{
                  color: isActive ? '#ff5f7e' : undefined,
                  fontWeight: isActive ? 500 : undefined,
                  transition: 'color 0.18s ease',
                }}
              >
                {entry.title}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
