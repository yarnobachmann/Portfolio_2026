'use client'

/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import type { Specs, Spec } from '@/lib/editor/fields'
import { mediaField } from './MediaFields'
import styles from './Editor.module.css'

const yesNo = [{ label: 'No', value: false }, { label: 'Yes', value: true }]

/** The side-panel control for one field. */
export function puckField(spec: Spec): any {
  const { label } = spec
  switch (spec.kind) {
    case 'area': return { type: 'textarea', label, contentEditable: spec.inline }
    case 'number': return { type: 'number', label }
    case 'toggle': return { type: 'radio', label, options: yesNo }
    case 'choice': return { type: 'select', label, options: spec.options.map(value => ({ label: value, value })) }
    case 'image':
    case 'video': return mediaField(label, spec.kind)
    case 'group': return { type: 'object', label, objectFields: puckFields(spec.items) }
    case 'list': return {
      type: 'array', label,
      arrayFields: puckFields(spec.items),
      defaultItemProps: Object.fromEntries(Object.entries(spec.items).map(([name, item]) => [name, defaultValue(item)])),
      getItemSummary: (row: any, index?: number) => summary(spec.items, row) || `${label} ${(index ?? 0) + 1}`,
    }
    default: return { type: 'text', label, contentEditable: 'inline' in spec && spec.inline }
  }
}

export const puckFields = (specs: Specs) => Object.fromEntries(Object.entries(specs).map(([name, spec]) => [name, puckField(spec)]))

function defaultValue(spec: Spec): unknown {
  if (spec.kind === 'toggle') return false
  if (spec.kind === 'list') return []
  if (spec.kind === 'image' || spec.kind === 'video') return {}
  if (spec.kind === 'number') return 0
  if (spec.kind === 'link') return spec.required ? '/' : ''
  return spec.required ? `New ${spec.label.toLowerCase()}` : ''
}

const summary = (specs: Specs, row: any) => {
  const name = Object.keys(specs).find(key => ['text', 'area'].includes(specs[key].kind) && typeof row[key] === 'string' && row[key])
  return name ? String(row[name]).slice(0, 40) : ''
}

const address = (value: any) => value?.upload?.url || value?.url || ''

function Media({ kind, value }: { kind: string; value: any }) {
  const url = address(value)
  if (!url) return null
  return kind === 'video' ? <video src={url} muted preload="metadata" /> : <img src={url} alt="" loading="lazy" />
}

/** Shows what the lists and pictures in the side panel hold, so changes are visible at once. */
export function PanelPreview({ specs, values }: { specs: Specs; values: Record<string, any> }) {
  const shown = Object.entries(specs).filter(([, spec]) => ['list', 'image', 'video'].includes(spec.kind))
  if (!shown.length) return null
  return (
    <>
      {shown.map(([key, spec]) => (
        <section key={key} className={styles.group}>
          <p className={styles.note}>{spec.label}</p>
          {spec.kind === 'list' ? (
            <ul className={styles.cards}>
              {(values[key] ?? []).map((row: any, index: number) => (
                <li key={index}>
                  {Object.entries(spec.items).map(([name, item]) =>
                    item.kind === 'image' || item.kind === 'video' ? <Media key={name} kind={item.kind} value={row[name]} />
                      : item.kind === 'toggle' ? null
                      : <span key={name}>{String(row[name] ?? '')}</span>)}
                </li>
              ))}
            </ul>
          ) : <div className={styles.single}><Media kind={spec.kind} value={values[key]} />{!address(values[key]) && <span className={styles.body}>Nothing chosen here yet.</span>}</div>}
        </section>
      ))}
    </>
  )
}
