/** Stored page blocks to on-page editor data and back. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { editable, htmlToLexical, lexicalToHtml } from './richtext'

export const blockTypes = ['text', 'image', 'carousel', 'gallery', 'viewer', 'video', 'clips', 'columns', 'code', 'button'] as const
const pictureLists = ['carousel', 'gallery', 'viewer']

export type EditorBlock = { type: string; props: Record<string, any> }

const media = (upload: any, url: any) => ({ upload: upload ?? null, url: url ?? '' })
const uploadId = (upload: any) => (upload && typeof upload === 'object' ? upload.id : upload) ?? null
const asset = (value: any = {}) => ({
  upload: uploadId(value.upload), url: value.url || null, alt: value.alt || null,
  width: value.width ?? null, height: value.height ?? null,
})

export function toEditorBlock(block: any, index: number): EditorBlock {
  const type: string = block.blockType
  const props: Record<string, any> = { id: block.id ?? `${type}-${index}`, blockName: block.blockName ?? '', heading: block.heading ?? '' }
  if (type === 'text' || type === 'columns') {
    props._body = block.body ?? null
    props.bodyLocked = !editable(block.body)
    props.body = props.bodyLocked ? '' : lexicalToHtml(block.body)
  }
  if (type === 'image' || type === 'columns') props.picture = block.picture ?? {}
  if (type === 'columns') props.pictureLeft = Boolean(block.pictureLeft)
  if (pictureLists.includes(type)) props.pictures = [...(block.files ?? []).map((upload: any) => ({ upload })), ...(block.pictures ?? [])]
  if (type === 'video') Object.assign(props, { video: media(block.file, block.src), still: media(block.posterFile, block.poster), caption: block.caption ?? '', sound: Boolean(block.sound) })
  if (type === 'clips') props.clips = (block.clips ?? []).map((clip: any) => ({ video: media(clip.file, clip.src), still: media(clip.posterFile, clip.poster), caption: clip.caption ?? '', vertical: Boolean(clip.vertical) }))
  if (type === 'code') Object.assign(props, { language: block.language ?? '', source: block.source ?? '', explanation: block.explanation ?? '', code: block.code ?? '', note: block.note ?? '' })
  if (type === 'button') Object.assign(props, { label: block.label ?? '', href: block.href ?? '' })
  return { type, props }
}

const videoFields = (entry: any) => ({
  file: entry.video?.upload ?? null, src: entry.video?.url || null,
  posterFile: entry.still?.upload ?? null, poster: entry.still?.url || null,
  caption: entry.caption || null,
})

/** The block as stored, with uploads still as whole files so it can be shown on screen. */
export function toStoredShape({ type, props }: EditorBlock): any {
  const block: any = { id: props.id, blockType: type, blockName: props.blockName || null, heading: props.heading || null }
  if (type === 'text' || type === 'columns') block.body = props._body
  if (type === 'image' || type === 'columns') block.picture = props.picture ?? {}
  if (type === 'columns') block.pictureLeft = Boolean(props.pictureLeft)
  if (pictureLists.includes(type)) Object.assign(block, { files: [], pictures: props.pictures ?? [] })
  if (type === 'video') Object.assign(block, videoFields(props), { sound: Boolean(props.sound) })
  if (type === 'clips') block.clips = (props.clips ?? []).map((clip: any) => ({ ...videoFields(clip), vertical: Boolean(clip.vertical) }))
  if (type === 'code') for (const key of ['language', 'source', 'explanation', 'code', 'note']) block[key] = props[key] || null
  if (type === 'button') for (const key of ['label', 'href']) block[key] = props[key] || null
  return block
}

/** The block ready to save. Text that was not touched keeps its original form. */
export function toStoredBlock(entry: EditorBlock, Parser?: typeof DOMParser): any {
  const block = toStoredShape(entry)
  const { props, type } = entry
  if ((type === 'text' || type === 'columns') && !props.bodyLocked) {
    const html = typeof props.body === 'string' ? props.body : ''
    const unchanged = html === lexicalToHtml(props._body)
    block.body = unchanged ? props._body : html && html !== '<p></p>' ? htmlToLexical(html, Parser) : null
  }
  if (block.picture) block.picture = asset(block.picture)
  if (block.pictures) block.pictures = block.pictures.map(asset)
  const ids = (clip: any) => ({ ...clip, file: uploadId(clip.file), posterFile: uploadId(clip.posterFile) })
  if (type === 'video') Object.assign(block, ids(block))
  if (block.clips) block.clips = block.clips.map(ids)
  return block
}
