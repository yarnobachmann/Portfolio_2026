/** Turns a project's older story fields into blocks, so they can be dragged around. Used by the import script. */
/* eslint-disable @typescript-eslint/no-explicit-any */
const base = { format: '', indent: 0, version: 1, direction: 'ltr' }
const text = (value: string) => ({ type: 'text', text: value, detail: 0, format: 0, mode: 'normal', style: '', version: 1 })
const paragraph = (value: string) => ({ ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: [text(value)] })
const list = (items: string[]) => ({
  ...base, type: 'list', listType: 'number', tag: 'ol', start: 1,
  children: items.map((item, index) => ({ ...base, type: 'listitem', value: index + 1, children: [text(item)] })),
})
const rich = (children: unknown[]) => ({ root: { ...base, type: 'root', children } })

const id = (value: any) => (value && typeof value === 'object' ? value.id : value) ?? undefined
const asset = (value: any) => ({ upload: id(value.upload), url: value.url, alt: value.alt, width: value.width, height: value.height })

export function toBlocks(doc: any, headings: { source: string; result: string }) {
  const blocks: any[] = []
  for (const chapter of doc.chapters ?? []) {
    const [first, ...rest] = (chapter.paragraphs ?? []).map((entry: any) => entry.text)
    const steps = (chapter.steps ?? []).map((entry: any) => entry.label)
    blocks.push({
      blockType: 'text', blockName: chapter.title, heading: chapter.title,
      body: rich([chapter.text, first].filter(Boolean).map(paragraph).concat(steps.length ? [list(steps) as any] : [])),
    })
    const video = chapter.video
    if (video?.src || video?.file) {
      blocks.push({ blockType: 'video', blockName: `Video: ${chapter.title}`, file: id(video.file), src: video.src, posterFile: id(video.posterFile), poster: video.poster, caption: video.caption, sound: Boolean(video.sound) })
    }
    if (chapter.visuals?.length) blocks.push({ blockType: 'gallery', blockName: `Pictures: ${chapter.title}`, pictures: chapter.visuals.map(asset) })
    if (rest.length) blocks.push({ blockType: 'text', blockName: `More text: ${chapter.title}`, body: rich(rest.map(paragraph)) })
  }
  ;(doc.examples ?? []).forEach((example: any, index: number) => {
    const { title, language, source, explanation, code, note } = example
    blocks.push({ blockType: 'code', blockName: `Code: ${title}`, heading: index ? title : `${headings.source}: ${title}`, language, source, explanation, code, note })
  })
  if (doc.result) blocks.push({ blockType: 'text', blockName: headings.result, heading: headings.result, body: rich([paragraph(doc.result)]) })
  return blocks
}
