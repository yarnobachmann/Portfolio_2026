import type { CollectionConfig } from 'payload'
import { isAdmin, publicRead } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'File', plural: 'Uploaded files' },
  admin: { group: 'Files', description: "Files you upload here. Pictures that came with the website are shown as previews on the pages that use them.", },
  access: {
    read: publicRead,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  upload: {
    staticDir: 'public/media',
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300, position: 'centre' },
      { name: 'card', width: 768, height: 576, position: 'centre' },
      { name: 'large', width: 1920, height: 1440, position: 'centre' },
    ],
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'video/mp4', 'video/webm'],
  },
  hooks: {
    beforeChange: [({ data, req }) => ({ ...data, alt: data.alt || req.file?.name?.replace(/\.[^.]+$/, '') })],
  },
  fields: [
    {
      name: 'alt',
      label: 'Description',
      type: 'text',
      admin: { description: 'What is in the picture. Left empty, the file name is used.' },
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
}
