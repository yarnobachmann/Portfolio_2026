'use client'

/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { useState } from 'react'
import styles from './Editor.module.css'

type Kind = 'image' | 'video'
export type MediaValue = { upload?: any; url?: string | null; alt?: string | null; width?: number | null; height?: number | null }

const address = (value?: MediaValue) => (typeof value?.upload === 'object' && value.upload?.url) || value?.url || ''

async function send(file: File) {
  const form = new FormData()
  form.append('_payload', JSON.stringify({}))
  form.append('file', file)
  const response = await fetch('/api/media', { method: 'POST', body: form, credentials: 'same-origin' })
  const result = await response.json()
  if (!response.ok) throw new Error(result.errors?.[0]?.message ?? 'Upload failed')
  return result.doc
}

function Preview({ url, kind }: { url: string; kind: Kind }) {
  return kind === 'video' ? <video src={url} muted preload="metadata" /> : <img src={url} alt="" />
}

/** Upload (or drop) new files, or pick ones uploaded earlier. */
function Chooser({ kind, many, onPick }: { kind: Kind; many?: boolean; onPick: (docs: any[]) => void }) {
  const [library, setLibrary] = useState<any[]>()
  const [status, setStatus] = useState('')

  const upload = async (files: File[]) => {
    if (!files.length) return
    setStatus('Uploading…')
    try {
      const docs = []
      for (const file of many ? files : files.slice(0, 1)) docs.push(await send(file))
      onPick(docs)
      setStatus('')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Upload failed')
    }
  }
  const browse = async () => {
    if (library) return setLibrary(undefined)
    const response = await fetch(`/api/media?limit=200&depth=0&sort=-createdAt&where[mimeType][contains]=${kind}`, { credentials: 'same-origin' })
    setLibrary(response.ok ? (await response.json()).docs : [])
  }

  return (
    <div className={styles.chooser} onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); upload(Array.from(event.dataTransfer.files)) }}>
      <label className={styles.button}>
        + Upload {kind === 'video' ? 'video' : many ? 'pictures' : 'picture'}
        <input type="file" hidden multiple={many} accept={kind === 'video' ? 'video/mp4,video/webm' : 'image/*'} onChange={event => { upload(Array.from(event.target.files ?? [])); event.target.value = '' }} />
      </label>
      <button type="button" className={styles.button} onClick={browse}>{library ? 'Close library' : 'From library'}</button>
      <small>{status || 'or drop a file here'}</small>
      {library && (
        <div className={styles.library}>
          {library.length ? library.map(doc => (
            <button key={doc.id} type="button" title={doc.filename} onClick={() => { onPick([doc]); if (!many) setLibrary(undefined) }}>
              <Preview url={doc.url} kind={kind} />
            </button>
          )) : <small>Nothing uploaded yet.</small>}
        </div>
      )}
    </div>
  )
}

function OneMedia({ kind, value, onChange }: { kind: Kind; value?: MediaValue; onChange: (value: MediaValue) => void }) {
  const url = address(value)
  return (
    <div className={styles.media}>
      {url && (
        <div className={styles.row}>
          <Preview url={url} kind={kind} />
          <button type="button" className={styles.button} onClick={() => onChange({})}>Remove</button>
        </div>
      )}
      <Chooser kind={kind} onPick={([doc]) => onChange({ upload: doc, url: '', alt: value?.alt })} />
      {kind === 'image' && url && <input className={styles.input} placeholder="Description" value={value?.alt ?? ''} onChange={event => onChange({ ...value, alt: event.target.value })} />}
    </div>
  )
}

function PictureList({ value = [], onChange }: { value?: MediaValue[]; onChange: (value: MediaValue[]) => void }) {
  const change = (index: number, by: number) => {
    const next = [...value]
    const [item] = next.splice(index, 1)
    if (by) next.splice(index + by, 0, item)
    onChange(next)
  }
  return (
    <div className={styles.media}>
      {value.map((item, index) => (
        <div key={`${address(item)}-${index}`} className={styles.row}>
          <Preview url={address(item)} kind="image" />
          <input className={styles.input} placeholder="Caption" value={item.alt ?? ''} onChange={event => onChange(value.map((entry, i) => (i === index ? { ...entry, alt: event.target.value } : entry)))} />
          <button type="button" aria-label="Move up" disabled={!index} onClick={() => change(index, -1)}>↑</button>
          <button type="button" aria-label="Move down" disabled={index === value.length - 1} onClick={() => change(index, 1)}>↓</button>
          <button type="button" aria-label="Delete picture" onClick={() => change(index, 0)}>✕</button>
        </div>
      ))}
      <Chooser kind="image" many onPick={docs => onChange([...value, ...docs.map(doc => ({ upload: doc }))])} />
    </div>
  )
}

const custom = (label: string, render: (value: any, onChange: (value: any) => void) => React.ReactElement) => ({
  type: 'custom' as const,
  label,
  render: ({ value, onChange }: { value: any; onChange: (value: any) => void }) => (
    <div><div className={styles.label}>{label}</div>{render(value, onChange)}</div>
  ),
})

export const mediaField = (label: string, kind: Kind) => custom(label, (value, onChange) => <OneMedia kind={kind} value={value} onChange={onChange} />)
export const picturesField = (label: string) => custom(label, (value, onChange) => <PictureList value={value} onChange={onChange} />)
