'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { createUsePuck } from '@puckeditor/core'
import type { Specs } from '@/lib/editor/fields'
import { Control } from './ListManager'
import form from './ListManager.module.css'
import styles from './Editor.module.css'

const usePuck = createUsePuck()

/** The settings behind whatever was clicked on the page. Changes show at once and go live with Publish. */
export default function PickDialog({ picked, specs, onClose }: { picked: string; specs: Specs; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const root = usePuck(state => state.appState.data.root) as any
  const dispatch = usePuck(state => state.dispatch)
  useEffect(() => {
    if (picked && !dialog.current?.open) dialog.current?.showModal()
  }, [picked])
  if (!picked) return null

  const link = picked.startsWith('link:') ? picked.slice(5) : ''
  const names = picked.split(',').filter(name => specs[name])
  const change = (name: string, value: unknown) => dispatch({ type: 'replaceRoot', root: { ...root, props: { ...root.props, [name]: value } } })

  return createPortal(
    <dialog ref={dialog} className={`${form.page} ${styles.pick}`} onClose={onClose}>
      <div className={form.body}>
        {link ? (
          <p>These come from their own list. Publish your changes first, then <a href={link}>open that list</a>.</p>
        ) : names.map(name => <Control key={name} spec={specs[name]} value={root.props?.[name]} onChange={value => change(name, value)} />)}
        {!link && !names.length && <p>Nothing to change here.</p>}
        <div className={form.actions}>
          <button type="button" className={form.save} onClick={() => dialog.current?.close()}>Done</button>
          {!link && <span>Press Publish to put it on the site.</span>}
        </div>
      </div>
    </dialog>,
    document.body,
  )
}
