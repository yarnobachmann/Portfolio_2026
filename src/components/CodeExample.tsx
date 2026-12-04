'use client'

import { useCopy } from './CopyProvider'
import { useState } from 'react'
import type { ProjectExample } from '@/lib/cms/projects'
import styles from './ProjectDetail.module.css'

export default function CodeExample({ example }: { example: ProjectExample }) {
  const labels = useCopy()
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(example.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <article className={styles.example}>
      <h3>{example.title}</h3>
      {example.explanation && <p>{example.explanation}</p>}
      <figure className={styles.code}>
        <div className={styles.codeBar}>
          <span>{example.source}</span>
          <span>{example.language}</span>
          <button type="button" onClick={copy} aria-live="polite">{copied ? labels.projectCopiedLabel : labels.projectCopyLabel}</button>
        </div>
        <pre tabIndex={0} data-lenis-prevent aria-label={example.title + ' source code'}><code>{example.code}</code></pre>
      </figure>
      {example.note && <p className={styles.codeNote}>{example.note}</p>}
    </article>
  )
}
