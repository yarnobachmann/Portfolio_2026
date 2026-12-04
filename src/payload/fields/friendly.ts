import type { Field } from 'payload'

const PREVIEW = '/src/payload/admin-ui/PathPreview#PathPreview'
const ROW = '/src/payload/admin-ui/RowName#RowName'
const mediaPaths = new Set(['url', 'src', 'poster', 'logoUrl', 'imageUrl', 'videoUrl', 'videoVerticalUrl', 'trailerUrl', 'trailerPoster', 'previewUrl', 'thumbnailUrl', 'portraitUrl'])

/** Adds a preview under every media path and readable names on list rows. Changes nothing in the database. */
export function friendly(fields: Field[]): Field[] {
  return fields.map(field => {
    const next = { ...field } as any // eslint-disable-line @typescript-eslint/no-explicit-any
    if (next.type === 'text' && mediaPaths.has(next.name)) {
      next.admin = { ...next.admin, components: { ...next.admin?.components, afterInput: [PREVIEW] } }
    }
    if (next.type === 'array') next.admin = { initCollapsed: true, ...next.admin, components: { ...next.admin?.components, RowLabel: ROW } }
    if (next.fields) next.fields = friendly(next.fields)
    if (next.blocks) next.blocks = next.blocks.map((block: { fields: Field[] }) => ({ ...block, fields: friendly(block.fields) }))
    if (next.tabs) next.tabs = next.tabs.map((tab: { fields: Field[] }) => ({ ...tab, fields: friendly(tab.fields) }))
    return next as Field
  })
}
