import { layoutField } from '../fields/blocks'
import type { GlobalConfig } from 'payload'
import { isAdmin, publicRead } from '../access'
import { mediaUpload } from '../fields/upload'

export const Streaming: GlobalConfig = {
  slug: 'streaming',
  label: 'Streaming',
  admin: {
    group: 'Pages', 
    },
  access: { read: publicRead, update: isAdmin },
  fields: [
    layoutField('Extra sections', 'Your own blocks on this page.'),
    { name: 'eyebrow', type: 'text' },
    { name: 'title', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'channels',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'slug', type: 'text', admin: { description: 'Address of the channel page: /streaming/slug' } },
        { name: 'story', type: 'textarea', admin: { description: 'Background. Leave an empty line between paragraphs.' } },
        { name: 'games', type: 'text', admin: { hidden: true } },
        { name: 'highlights', type: 'array', fields: [{ name: 'title', type: 'text', required: true }, { name: 'text', type: 'textarea' }] },
        {
          name: 'shots',
          type: 'array',
          fields: [
            mediaUpload('file', 'image', 'Picture'),
            { name: 'url', type: 'text' },
            { name: 'caption', type: 'text' },
            { name: 'character', type: 'checkbox', admin: { description: 'Tick for a cut-out character: shown small, without a frame' } },
          ],
        },
        mediaUpload('trailerFile', 'video', 'Trailer'),
        { name: 'trailerUrl', type: 'text' },
        mediaUpload('trailerPosterFile', 'image', 'Trailer poster'),
        { name: 'trailerPoster', type: 'text' },
        {
          name: 'clips',
          type: 'array',
          fields: [
            mediaUpload('file', 'video', 'Video'),
            { name: 'url', type: 'text' },
            mediaUpload('posterFile', 'image', 'Poster'),
            { name: 'poster', type: 'text' },
            { name: 'caption', type: 'text' },
            { name: 'vertical', type: 'checkbox', admin: { description: 'Tick for upright (phone) clips' } },
          ],
        },
        layoutField('Extra sections', 'Add your own blocks to this channel page.'),
        { name: 'language', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'theme', type: 'select', defaultValue: 'rose', options: ['rose', 'violet'] },
        mediaUpload('logoFile', 'image', 'Logo'),
        { name: 'logoUrl', type: 'text' },
        mediaUpload('imageFile', 'image', 'Character picture'),
        { name: 'imageUrl', type: 'text' },
        mediaUpload('videoFile', 'video', 'Header video'),
        { name: 'videoUrl', type: 'text' },
        mediaUpload('videoVerticalFile', 'video', 'Header video (phones)'),
        { name: 'videoVerticalUrl', type: 'text', admin: { description: 'Used on phones' } },
        {
          name: 'links',
          type: 'array',
          fields: [
            { name: 'platform', type: 'text', required: true },
            { name: 'handle', type: 'text' },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
