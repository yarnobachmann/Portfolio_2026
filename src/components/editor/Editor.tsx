'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Panel } from '@/lib/editor/panels'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ActionBar, createUsePuck, Puck, type Data } from '@puckeditor/core'
import '@puckeditor/core/no-external.css'
import './puck-dark.css'
import { toStoredBlock } from '@/lib/editor/convert'
import type { PageDef } from '@/lib/editor/pages'
import type { Live } from './LivePage'
import PickDialog from './PickDialog'
import { PickContext } from './pick'
import type { Specs } from '@/lib/editor/fields'
import { blockLabels, pageConfig, projectConfig } from './config'
import styles from './Editor.module.css'

const usePuck = createUsePuck()

/** One-click additions; every other block can be dragged in from the list on the left. */
const quickAdd = [['text', 'Text'], ['gallery', 'Pictures'], ['carousel', 'Carousel'], ['video', 'Video']]

/** The bar on a selected block: plus buttons, then Puck's own duplicate and delete. */
function BlockBar({ label, children, parentAction }: { label?: string; children: React.ReactNode; parentAction: React.ReactNode }) {
  const dispatch = usePuck(state => state.dispatch)
  const selector = usePuck(state => state.appState.ui.itemSelector)
  const add = (componentType: string) => {
    if (selector) dispatch({ type: 'insert', componentType, destinationIndex: selector.index + 1, destinationZone: selector.zone ?? 'root:default-zone' })
  }
  return (
    <ActionBar label={label}>
      <ActionBar.Group>{parentAction}</ActionBar.Group>
      <ActionBar.Group>
        {quickAdd.map(([type, name]) => (
          <ActionBar.Action key={type} label={`Add ${blockLabels[type].toLowerCase()} below`} onClick={() => add(type)}>
            <span className={styles.add}>+ {name}</span>
          </ActionBar.Action>
        ))}
        {children}
      </ActionBar.Group>
    </ActionBar>
  )
}

/** A click on a block in the list adds it too: below the selected block, otherwise at the end. */
function ListItem({ children, name }: { children: React.ReactNode; name: string }) {
  const dispatch = usePuck(state => state.dispatch)
  const selector = usePuck(state => state.appState.ui.itemSelector)
  const count = usePuck(state => state.appState.data.content.length)
  const add = () => dispatch({ type: 'insert', componentType: name, destinationIndex: selector ? selector.index + 1 : count, destinationZone: 'root:default-zone' })
  return (
    <div role="button" tabIndex={0} title="Click to add, or drag onto the page" onClick={add} onKeyDown={event => { if (event.key === 'Enter') add() }}>
      {children}
    </div>
  )
}

function Buttons({ children, viewUrl, formUrl, status, onDraft, links = [], labels, onLabels }: { labels: string; onLabels: (names: string) => void; links?: { label: string; href: string }[]; children: React.ReactNode; viewUrl: string; formUrl: string; status: string; onDraft?: (data: Data) => void }) {
  const data = usePuck(state => state.appState.data)
  return (
    <>
      <span className={styles.status} role="status">{status}</span>
      {links.map(link => <a key={link.href} className={styles.link} href={link.href}>{link.label}</a>)}
      {labels && <button type="button" className={styles.draft} onClick={() => onLabels(labels)}>Small texts</button>}
      <a className={styles.link} href="/studio">Dashboard</a>
      <a className={styles.link} href={viewUrl} target="_blank" rel="noreferrer">View page</a>
      <a className={styles.link} href={formUrl}>Form view</a>
      {onDraft && <button type="button" className={styles.draft} onClick={() => onDraft(data)}>Save draft</button>}
      {children}
    </>
  )
}

type Props = { title: string; saveUrl: string; viewUrl: string; formUrl: string; initial: Data; page?: PageDef; panels: Panel[]; drafts?: boolean; draft?: boolean; live?: Live; links?: { label: string; href: string }[] }

export default function Editor({ title, saveUrl, viewUrl, formUrl, initial, page, panels, drafts, draft, live, links }: Props) {
  const [status, setStatus] = useState(draft ? 'Draft, not on the site yet' : drafts ? '' : 'Publish goes live at once')
  const dirty = useRef(false)
  const [picked, setPicked] = useState('')
  const specs: Specs = useMemo(() => Object.fromEntries(panels.flatMap(panel => Object.entries(panel.fields).map(([name, spec]) => [page ? `${panel.source}__${name}` : name, spec]))), [page, panels])
  const config = useMemo(() => (page ? pageConfig(page, panels, live) : projectConfig(panels, live)), [page, panels, live])
  // Only texts that were really changed are sent, so untouched ones stay as stored.
  const stored = useRef((initial.root.props ?? {}) as Record<string, unknown>)

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => { if (dirty.current) event.preventDefault() }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [])

  const save = async (data: Data, publish: boolean) => {
    setStatus('Saving…')
    try {
      const root = (data.root.props ?? {}) as Record<string, unknown>
      const values = Object.fromEntries(Object.entries(root).filter(([key, value]) => JSON.stringify(value) !== JSON.stringify(stored.current[key])))
      const response = await fetch(saveUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ publish, values, layout: data.content.map(entry => toStoredBlock(entry as never)) }),
      })
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error ?? 'Saving failed')
      // A draft is not on the site, so a later publish has to send these again.
      if (publish) stored.current = root
      dirty.current = false
      setStatus(publish ? 'Published' : 'Draft saved')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Saving failed')
    }
  }

  // Puck reports once on opening; only later changes count as unsaved.
  const first = useRef(JSON.stringify([initial.root.props, initial.content]))

  return (
    <PickContext.Provider value={setPicked}>
    <Puck
      config={config}
      data={initial}
      headerTitle={title}
      headerPath={viewUrl}
      onChange={data => { if (JSON.stringify([data.root.props, data.content]) !== first.current) { dirty.current = true; setStatus('Not saved yet') } }}
      onPublish={data => save(data, true)}
      overrides={{
        actionBar: BlockBar,
        drawerItem: ListItem,
        headerActions: ({ children }) => <Buttons labels={Object.keys(specs).filter(key => key.startsWith('site-content__') && specs[key].kind !== 'image').join(',')} onLabels={setPicked} links={links} viewUrl={viewUrl} formUrl={formUrl} status={status} onDraft={drafts ? data => save(data, false) : undefined}>{children}<PickDialog picked={picked} specs={specs} onClose={() => setPicked('')} /></Buttons>,
      }}
    />
    </PickContext.Provider>
  )
}
