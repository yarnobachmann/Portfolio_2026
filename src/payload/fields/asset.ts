import type { Field } from 'payload'
import { mediaUpload } from './upload'

/** An image that lives in /public (or any https URL), without needing a media upload. */
export const assetFields: Field[] = [
  mediaUpload('upload', 'image'),
  { name: 'url', type: 'text', admin: { description: 'e.g. /project-media/studies/example.webp' } },
  { name: 'alt', type: 'text' },
  { name: 'width', type: 'number' },
  { name: 'height', type: 'number' },
]
