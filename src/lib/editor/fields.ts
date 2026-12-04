/** One description per editable field, used both to show it and to check it before saving. Safe in the browser. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { safeUrl } from '../safe-url'

export type Spec =
  | { kind: 'text' | 'area' | 'link' | 'number' | 'toggle'; label: string; required?: boolean; /** Typed straight on the page. */ inline?: boolean }
  | { kind: 'choice'; label: string; options: string[]; required?: boolean }
  /** An uploaded file (stored in the field itself, or in `file`) with an optional typed path in `path`. */
  | { kind: 'image' | 'video'; label: string; file?: string; path?: string; required?: boolean }
  | { kind: 'list' | 'group'; label: string; items: Specs; required?: boolean }
export type Specs = Record<string, Spec>

export const text = (label: string, required?: boolean): Spec => ({ kind: 'text', label, required })
export const area = (label: string): Spec => ({ kind: 'area', label })
/** The same field, also typed straight on the page. Only for text the page shows as it is. */
export const typed = (spec: Spec): Spec => ({ ...spec, inline: true } as Spec)
export const link = (label: string, required?: boolean): Spec => ({ kind: 'link', label, required })
export const num = (label: string, required?: boolean): Spec => ({ kind: 'number', label, required })
export const toggle = (label: string): Spec => ({ kind: 'toggle', label })
export const choice = (label: string, options: string[]): Spec => ({ kind: 'choice', label, options })
export const image = (label: string, file?: string, path?: string): Spec => ({ kind: 'image', label, file, path })
export const video = (label: string, file?: string, path?: string): Spec => ({ kind: 'video', label, file, path })
export const list = (label: string, items: Specs): Spec => ({ kind: 'list', label, items })
export const group = (label: string, items: Specs): Spec => ({ kind: 'group', label, items })

const uploadId = (value: any) => (value && typeof value === 'object' ? value.id : value) ?? null

/** Stored data to what the editor shows. */
export function readValue(spec: Spec, name: string, doc: any): any {
  const value = doc?.[name]
  switch (spec.kind) {
    case 'toggle': return Boolean(value)
    case 'number': return value ?? ''
    case 'image':
    case 'video': return { upload: doc?.[spec.file ?? name] ?? null, url: (spec.path && doc?.[spec.path]) || '' }
    case 'group': return readValues(spec.items, value)
    case 'list': return (value ?? []).map((row: any) => ({ _id: row.id, ...readValues(spec.items, row) }))
    default: return value ?? ''
  }
}

export const readValues = (specs: Specs, doc: any) =>
  Object.fromEntries(Object.entries(specs).map(([name, spec]) => [name, readValue(spec, name, doc)]))

const missing = (value: unknown) => value === null || value === undefined || value === ''

/** What the editor sent back, checked, as the fields to store. Throws a readable message when it is not allowed. */
export function writeValue(spec: Spec, name: string, value: any, current: any): Record<string, unknown> {
  const fail = (why: string) => { throw new Error(`${spec.label}: ${why}`) }
  const out = (stored: unknown) => {
    if (spec.required && missing(stored)) fail('this cannot be empty')
    return { [name]: stored }
  }
  switch (spec.kind) {
    case 'toggle': return out(value === true)
    case 'number': {
      if (missing(value)) return out(null)
      const number = Number(value)
      return Number.isFinite(number) ? out(number) : fail('use a number')
    }
    case 'image':
    case 'video': {
      const file = uploadId(value?.upload)
      const stored: Record<string, unknown> = {}
      if (!spec.path) return { [spec.file ?? name]: file }
      const path = String(value?.url ?? '').trim()
      if (path && !safeUrl(path)) fail('that path is not allowed')
      stored[spec.file ?? name] = file
      stored[spec.path] = path || null
      return stored
    }
    case 'group': return { [name]: { ...current?.[name], ...writeValues(spec.items, value, current?.[name]) } }
    case 'list': {
      if (!Array.isArray(value) || value.length > 200) fail('that list cannot be saved')
      const before = new Map<string, any>((current?.[name] ?? []).map((row: any) => [row.id, row]))
      const used = new Set<string>()
      return {
        [name]: value.map((row: any) => {
          // A duplicated entry carries the same id; the copy gets a new one.
          const old = !used.has(row?._id) ? before.get(row?._id) : undefined
          if (old) used.add(row._id)
          return { ...old, ...writeValues(spec.items, row, old) }
        }),
      }
    }
    default: {
      if (typeof value !== 'string' && !missing(value)) fail('use text')
      const written = String(value ?? '')
      if (written.length > 20000) fail('too long')
      if (spec.kind === 'link' && written.trim() && !safeUrl(written)) fail('start a link with /, https:// or mailto:')
      if (spec.kind === 'choice' && written && !spec.options.includes(written)) fail('unknown choice')
      return out(spec.kind === 'choice' && !written ? null : written)
    }
  }
}

export const writeValues = (specs: Specs, values: any, current: any): Record<string, unknown> =>
  Object.assign({}, ...Object.entries(specs).map(([name, spec]) => writeValue(spec, name, values?.[name], current)))
