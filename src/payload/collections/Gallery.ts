import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrPublished } from '../access'

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  labels: { singular: 'Photo', plural: 'Photos' },
  access: {
    read: isAdminOrPublished,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  admin: {
    group: 'My work', 
    useAsTitle: 'title',
    defaultColumns: ['title', 'filter', 'featured', 'order', '_status'],
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'filter',
      type: 'select',
      required: true,
      options: [
        { label: 'Landscape', value: 'Landscape' },
        { label: 'Portrait', value: 'Portrait' },
        { label: 'Urban', value: 'Urban' },
        { label: 'Nature', value: 'Nature' },
        { label: 'Architecture', value: 'Architecture' },
        { label: 'Macro', value: 'Macro' },
        { label: 'Product & Still Life', value: 'Product & Still Life' },
        { label: 'Wildlife', value: 'Wildlife' },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { description: 'Overrides the static file below' },
    },
    {
      name: 'asset',
      type: 'group',
      fields: [
        { name: 'url', type: 'text' },
        { name: 'thumbnailUrl', type: 'text' },
        { name: 'alt', type: 'text' },
        { name: 'width', type: 'number' },
        { name: 'height', type: 'number' },
        { name: 'blurDataURL', type: 'textarea' },
      ],
    },
    { name: 'palette', type: 'array', fields: [{ name: 'hex', type: 'text', required: true }] },
    {
      name: 'exif',
      type: 'group',
      fields: [
        { name: 'camera', type: 'text' },
        { name: 'focalLength', type: 'text' },
        { name: 'aperture', type: 'text' },
        { name: 'shutter', type: 'text' },
        { name: 'iso', type: 'text' },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show this photo in the homepage featured section',
        position: 'sidebar',
      },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Display order (lower = first)',
        position: 'sidebar',
      },
    },
  ],
}
