import type { Field } from 'payload'

/** A file from the media library. When filled in, it wins over the path field next to it. */
export const mediaUpload = (name: string, kind: 'image' | 'video', label?: string): Field => ({
  name,
  ...(label ? { label } : {}),
  type: 'upload',
  relationTo: 'media',
  filterOptions: { mimeType: { contains: kind } },
  admin: { description: 'Upload or pick a file. Replaces the path field.' },
})
