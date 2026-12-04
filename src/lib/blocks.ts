/** Turns stored blocks into what the page needs. Safe to use in the browser. */
/* eslint-disable @typescript-eslint/no-explicit-any */
export type Picture = { url: string; alt?: string; width?: number; height?: number }
export type PageClip = { url: string; poster?: string; caption?: string; vertical?: boolean; sound?: boolean }
export type PageBlock = {
  id: string
  type: string
  heading?: string
  body?: any
  pictures: Picture[]
  clips: PageClip[]
  pictureLeft?: boolean
  language?: string
  source?: string
  explanation?: string
  code?: string
  note?: string
  label?: string
  href?: string
}

const file = (value: any) => (value && typeof value === 'object' && value.url ? value : undefined)

function picture(upload: any, asset: any = {}): Picture | undefined {
  const uploaded = file(upload)
  const url = uploaded?.url ?? asset.url
  if (!url) return undefined
  const size = uploaded ?? asset
  return { url, alt: asset.alt || uploaded?.alt || undefined, width: size.width ?? undefined, height: size.height ?? undefined }
}

function clip(entry: any): PageClip | undefined {
  const url = file(entry.file)?.url ?? entry.src
  if (!url) return undefined
  return { url, poster: file(entry.posterFile)?.url ?? entry.poster ?? undefined, caption: entry.caption ?? undefined, vertical: Boolean(entry.vertical), sound: Boolean(entry.sound) }
}

export function toPageBlocks(layout: any): PageBlock[] {
  return (Array.isArray(layout) ? layout : []).map((block, index) => {
    const single = block.picture ? picture(block.picture.upload, block.picture) : undefined
    const many = [
      ...(block.files ?? []).map((upload: any) => picture(upload)),
      ...(block.pictures ?? []).map((asset: any) => picture(asset.upload, asset)),
      single,
    ].filter(Boolean) as Picture[]
    const clips = (block.blockType === 'video' ? [clip(block)] : (block.clips ?? []).map(clip)).filter(Boolean) as PageClip[]
    return {
      id: block.id ?? String(index),
      type: block.blockType,
      heading: block.heading ?? undefined,
      body: block.body ?? undefined,
      pictures: many,
      clips,
      pictureLeft: Boolean(block.pictureLeft),
      language: block.language ?? undefined,
      source: block.source ?? undefined,
      explanation: block.explanation ?? undefined,
      code: block.code ?? undefined,
      note: block.note ?? undefined,
      label: block.label ?? undefined,
      href: block.href ?? undefined,
    }
  })
}
