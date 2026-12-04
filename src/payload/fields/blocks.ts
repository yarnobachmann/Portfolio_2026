import type { Block, Field } from 'payload'
import { assetFields } from './asset'
import { mediaUpload } from './upload'

const heading: Field = { name: 'heading', type: 'text', admin: { description: 'Optional title above this block' } }

const manyFiles = (kind: 'image', label: string): Field => ({
  name: 'files',
  label,
  type: 'upload',
  relationTo: 'media',
  hasMany: true,
  filterOptions: { mimeType: { contains: kind } },
  admin: { description: 'Drop several pictures at once, then drag them into order.' },
})

const pictures: Field = {
  name: 'pictures',
  label: 'Pictures that came with the website',
  type: 'array',
  fields: assetFields,
}

const videoFields = (): Field[] => [
  mediaUpload('file', 'video', 'Video (drop an mp4 here)'),
  { name: 'src', label: 'Or video path', type: 'text' },
  mediaUpload('posterFile', 'image', 'Still shown before it plays'),
  { name: 'poster', label: 'Or still path', type: 'text' },
  { name: 'caption', type: 'text' },
]

const block = (slug: string, label: string, fields: Field[]): Block => ({
  slug,
  labels: { singular: label, plural: label },
  imageURL: `/admin-blocks/${slug}.svg`,
  imageAltText: label,
  fields: [heading, ...fields],
})

const blocks = (): Block[] => [
  block('text', 'Text', [{ name: 'body', type: 'richText' }]),
  block('image', 'One picture', [{ name: 'picture', type: 'group', fields: assetFields }]),
  block('carousel', 'Carousel', [manyFiles('image', 'Slides'), pictures]),
  block('gallery', 'Picture grid', [manyFiles('image', 'Pictures'), pictures]),
  block('viewer', 'Big picture with thumbnails', [manyFiles('image', 'Pictures'), pictures]),
  block('video', 'Video', [...videoFields(), { name: 'sound', type: 'checkbox', admin: { description: 'Tick if the video has sound' } }]),
  block('clips', 'Clip collection', [{ name: 'clips', type: 'array', fields: [...videoFields(), { name: 'vertical', type: 'checkbox', admin: { description: 'Tick for upright (phone) clips' } }] }]),
  block('columns', 'Text next to picture', [
    { name: 'body', type: 'richText' },
    { name: 'picture', type: 'group', fields: assetFields },
    { name: 'pictureLeft', type: 'checkbox', label: 'Picture on the left' },
  ]),
  block('code', 'Code example', [
    { name: 'language', type: 'text' },
    { name: 'source', type: 'text', admin: { description: 'File the excerpt comes from' } },
    { name: 'explanation', type: 'textarea' },
    { name: 'code', type: 'code' },
    { name: 'note', type: 'textarea' },
  ]),
  block('button', 'Button', [{ name: 'label', type: 'text' }, { name: 'href', label: 'Link', type: 'text' }]),
]

/** The drag-and-drop page builder. */
export const layoutField = (label: string, description: string): Field => ({
  name: 'layout',
  label,
  type: 'blocks',
  labels: { singular: 'Block', plural: 'Blocks' },
  admin: { description, initCollapsed: true },
  blocks: blocks(),
})
