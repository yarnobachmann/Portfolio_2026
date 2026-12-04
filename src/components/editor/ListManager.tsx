'use client'

/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import { useState } from 'react'
import { readValues, writeValues, type Spec, type Specs } from '@/lib/editor/fields'
import { mediaField } from './MediaFields'
import styles from './ListManager.module.css'

type Props = { slug: string; title: string; view: string; name: string; drafts?: boolean; fields: Specs; docs: any[] }

export function Control({ spec, value, onChange }: { spec: Spec; value: any; onChange: (value: any) => void }) {
  if (spec.kind === 'image' || spec.kind === 'video') {
    const field = mediaField(spec.label, spec.kind)
    return <div className={styles.media}>{field.render({ value, onChange })}</div>
  }
  if (spec.kind === 'group') {
    return (
      <details>
        <summary>{spec.label}</summary>
        {Object.entries(spec.items).map(([key, item]) => <Control key={key} spec={item} value={value?.[key]} onChange={next => onChange({ ...value, [key]: next })} />)}
      </details>
    )
  }
  if (spec.kind === 'list') {
    const rows: any[] = value ?? []
    const move = (from: number, to: number) => { const next = [...rows]; next.splice(to, 0, ...next.splice(from, 1)); onChange(next) }
    return (
      <div className={styles.rows}>
        <span>{spec.label}</span>
        {rows.map((row, index) => (
          <details key={row._id ?? index}>
            <summary>{Object.keys(spec.items).map(key => row[key]).find(text => typeof text === 'string' && text) || `${index + 1}`}</summary>
            {Object.entries(spec.items).map(([key, item]) => <Control key={key} spec={item} value={row[key]} onChange={next => onChange(rows.map((other, at) => (at === index ? { ...other, [key]: next } : other)))} />)}
            <div className={styles.actions}>
              <button type="button" disabled={index === 0} onClick={() => move(index, index - 1)}>Move up</button>
              <button type="button" disabled={index === rows.length - 1} onClick={() => move(index, index + 1)}>Move down</button>
              <button type="button" onClick={() => onChange(rows.filter((_, at) => at !== index))}>Remove</button>
            </div>
          </details>
        ))}
        <div className={styles.actions}>
          <button type="button" onClick={() => onChange([...rows, Object.fromEntries(Object.entries(spec.items).map(([key, item]) => [key, item.kind === 'list' ? [] : item.kind === 'image' || item.kind === 'video' ? {} : item.kind === 'toggle' ? false : item.required ? (item.kind === 'link' ? '/' : item.kind === 'number' ? 0 : `New ${item.label.toLowerCase()}`) : '']))])}>+ Add</button>
        </div>
      </div>
    )
  }
  if (spec.kind === 'toggle') {
    return <label className={styles.toggle}><input type="checkbox" checked={Boolean(value)} onChange={event => onChange(event.target.checked)} />{spec.label}</label>
  }
  return (
    <label>
      <span>{spec.label}</span>
      {spec.kind === 'area' ? <textarea rows={3} value={value ?? ''} onChange={event => onChange(event.target.value)} />
        : spec.kind === 'choice' ? <select value={value ?? ''} onChange={event => onChange(event.target.value)}><option value="">Choose…</option>{spec.options.map(option => <option key={option}>{option}</option>)}</select>
        : <input type={spec.kind === 'number' ? 'number' : 'text'} value={value ?? ''} onChange={event => onChange(event.target.value)} />}
    </label>
  )
}

const picture = (doc: any) => doc?.image?.sizes?.thumbnail?.url ?? doc?.image?.url ?? doc?.asset?.thumbnailUrl ?? doc?.asset?.url ?? doc?.file?.url ?? doc?.previewUrl

function Item({ doc, onDone, onRemove, ...page }: Props & { doc: any; onDone: (doc: any) => void; onRemove: () => void }) {
  const fresh = !doc.id
  const [values, setValues] = useState<Record<string, any>>(() => readValues(page.fields, doc))
  const [open, setOpen] = useState(fresh)
  const [status, setStatus] = useState('')

  const request = async (method: string, url: string, body?: unknown) => {
    const response = await fetch(url, { method, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.errors?.[0]?.message ?? 'That did not work')
    return result
  }

  const save = async () => {
    setStatus('Saving…')
    try {
      const data = { ...writeValues(page.fields, values, doc), ...(page.drafts ? { _status: 'published' } : {}) }
      const result = await request(fresh ? 'POST' : 'PATCH', `/api/${page.slug}${fresh ? '' : `/${doc.id}`}?depth=1`, data)
      setStatus('Saved, live now')
      onDone(result.doc)
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'That did not work')
    }
  }

  const remove = async () => {
    if (fresh) return onRemove()
    if (!window.confirm(`Delete "${doc[page.name]}" for good? This cannot be undone.`)) return
    try {
      await request('DELETE', `/api/${page.slug}/${doc.id}`)
      onRemove()
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'That did not work')
    }
  }

  return (
    <li className={styles.item} data-open={open || undefined}>
      <button type="button" className={styles.head} aria-expanded={open} onClick={() => setOpen(!open)}>
        {picture(doc) ? <img src={picture(doc)} alt="" loading="lazy" /> : null}
        <strong>{values[page.name] || 'New item'}</strong>
        <span>{open ? 'Close' : 'Edit'}</span>
      </button>
      {open && (
        <div className={styles.body}>
          {Object.entries(page.fields).map(([key, spec]) => <Control key={key} spec={spec} value={values[key]} onChange={next => { setValues(all => ({ ...all, [key]: next })); setStatus('Not saved yet') }} />)}
          <div className={styles.actions}>
            <button type="button" className={styles.save} onClick={save}>Save</button>
            <button type="button" onClick={remove}>Delete</button>
            <span role="status">{status}</span>
          </div>
        </div>
      )}
    </li>
  )
}

export default function ListManager(props: Props) {
  const [docs, setDocs] = useState(() => props.docs.map(doc => ({ key: String(doc.id), doc })))
  const [search, setSearch] = useState('')
  const wanted = docs.filter(({ doc }) => !doc.id || String(doc[props.name] ?? '').toLowerCase().includes(search.toLowerCase()))
  return (
    <main className={styles.page}>
      <a className={styles.back} href="/studio">← Dashboard</a>
      <header>
        <h1>{props.title}</h1>
        <input placeholder="Search" aria-label="Search" value={search} onChange={event => setSearch(event.target.value)} />
        <a href={props.view} target="_blank" rel="noreferrer">View page</a>
        <button type="button" className={styles.save} onClick={() => setDocs(all => [{ key: `new-${Date.now()}`, doc: {} }, ...all])}>+ Add</button>
      </header>
      <ul>
        {wanted.map(entry => (
          <Item key={entry.key} {...props} doc={entry.doc}
            onDone={doc => setDocs(all => all.map(other => (other.key === entry.key ? { key: entry.key, doc } : other)))}
            onRemove={() => setDocs(all => all.filter(other => other.key !== entry.key))} />
        ))}
      </ul>
    </main>
  )
}
