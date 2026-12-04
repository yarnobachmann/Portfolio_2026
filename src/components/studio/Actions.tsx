'use client'

import { useState } from 'react'
import styles from './Studio.module.css'

async function post(url: string, init: RequestInit) {
  const response = await fetch(url, { method: 'POST', credentials: 'same-origin', ...init })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error ?? result.errors?.[0]?.message ?? 'That did not work')
  return result
}
const json = (body: unknown) => ({ headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
const message = (error: unknown) => (error instanceof Error ? error.message : 'That did not work')

/** Makes a draft and opens it in the page editor. */
export function NewProject() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  if (!open) return <button type="button" className={styles.primary} onClick={() => setOpen(true)}>+ New project</button>
  return (
    <form className={styles.form} onSubmit={async event => {
      event.preventDefault()
      const form = new FormData(event.currentTarget)
      setStatus('Making it…')
      try {
        const { slug } = await post('/api/studio/project', json({ title: form.get('title'), tag: form.get('tag') }))
        window.location.assign(`/edit/${slug}`)
      } catch (error) {
        setStatus(message(error))
      }
    }}>
      <input name="title" placeholder="Project name" aria-label="Project name" required maxLength={120} autoFocus />
      <select name="tag" aria-label="Kind"><option>Development</option><option>Photography</option><option>Design</option></select>
      <button type="submit" className={styles.primary}>Create</button>
      <span role="status">{status}</span>
    </form>
  )
}

/** Uploads one or more pictures and puts each in the gallery. */
export function AddPhotos({ filters }: { filters: string[] }) {
  const [filter, setFilter] = useState(filters[0])
  const [status, setStatus] = useState('')

  const add = async (files: File[]) => {
    if (!files.length) return
    let done = 0
    try {
      for (const file of files) {
        setStatus(`Uploading ${done + 1} of ${files.length}…`)
        const title = file.name.replace(/\.[^.]+$/, '')
        const form = new FormData()
        form.append('_payload', JSON.stringify({ alt: title }))
        form.append('file', file)
        const { doc } = await post('/api/media', { body: form })
        await post('/api/gallery', json({ title, filter, image: doc.id, _status: 'published' }))
        done++
      }
      window.location.reload()
    } catch (error) {
      setStatus(`${done} added. ${message(error)}`)
    }
  }

  return (
    <div className={styles.form} onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); add(Array.from(event.dataTransfer.files)) }}>
      <select aria-label="Category" value={filter} onChange={event => setFilter(event.target.value)}>{filters.map(name => <option key={name}>{name}</option>)}</select>
      <label className={styles.primary}>
        + Add photos
        <input type="file" accept="image/*" multiple hidden onChange={event => { add(Array.from(event.target.files ?? [])); event.target.value = '' }} />
      </label>
      <span role="status">{status || 'or drop them here. They go live at once.'}</span>
    </div>
  )
}
