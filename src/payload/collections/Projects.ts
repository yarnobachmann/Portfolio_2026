import { layoutField } from '../fields/blocks'
import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrPublished } from '../access'
import { assetFields } from '../fields/asset'
import { mediaUpload } from '../fields/upload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  access: {
    read: isAdminOrPublished,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  admin: {
    group: 'My work', description: "Press Publish to put changes on the site. Save draft keeps them to yourself.", 
    useAsTitle: 'title',
    defaultColumns: ['title', 'tag', 'year', '_status'],
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        { label: 'Basics', fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Web address',
      type: 'text',
      required: true,
      unique: true,
      hooks: {
        beforeValidate: [({ value, data }) => value || String(data?.title ?? '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')],
      },
      admin: { description: 'Leave empty: it is made from the title.' },
    },
    {
      name: 'tag',
      type: 'select',
      required: true,
      options: [
        { label: 'Development', value: 'Development' },
        { label: 'Photography', value: 'Photography' },
        { label: 'Design', value: 'Design' },
      ],
    },
    {
      name: 'year',
      type: 'text',
      required: true,
    },
    {
      name: 'desc',
      type: 'textarea',
      required: true,
    },
    {
      name: 'tech',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'accent',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Highlight this project with the accent color',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show on homepage featured section',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
    },
    {
      name: 'url',
      type: 'text',
      admin: {
        description: 'Live project URL',
      },
    },
    {
      name: 'github',
      type: 'text',
      admin: {
        description: 'GitHub repository URL',
      },
    },
    {
      name: 'content',
      type: 'richText',
      admin: {
        description: 'Legacy rich text. The detail page uses the case study fields below.',
      },
    },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar', description: 'Lower shows first' } },
        ] },
        { label: 'Page', fields: [
          layoutField('Page content', 'Press "Add Block" to add text, a carousel, a video and more. Drag the dots to move a block. Press Publish to put it on the site.'),
        ] },
        { label: 'Header', description: 'The top of the project page.', fields: [
        { name: 'headline', type: 'text' },
        { name: 'focus', type: 'text' },
        {
          name: 'tone',
          type: 'select',
          defaultValue: 'rust',
          options: ['ochre', 'rust', 'cyan'],
        },
        { name: 'intro', type: 'textarea' },
        { name: 'hero', type: 'group', fields: assetFields },
        {
          name: 'chapters',
          type: 'array', admin: { condition: (data) => !data?.layout?.length },
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
            { name: 'paragraphs', type: 'array', fields: [{ name: 'text', type: 'textarea', required: true }] },
            { name: 'steps', type: 'array', fields: [{ name: 'label', type: 'text', required: true }] },
            { name: 'visuals', type: 'array', fields: assetFields },
            {
              name: 'video',
              type: 'group',
              fields: [
                mediaUpload('file', 'video', 'Video'),
                { name: 'src', type: 'text' },
                mediaUpload('posterFile', 'image', 'Poster'),
                { name: 'poster', type: 'text' },
                { name: 'caption', type: 'text' },
                { name: 'sound', type: 'checkbox', admin: { description: 'Tick if the video has sound: the preview card then plays it' } },
              ],
            },
          ],
        },
        {
          name: 'examples',
          type: 'array',
          admin: { condition: (data) => !data?.layout?.length, description: 'Code excerpts shown under "From the source"' },
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'language', type: 'text', required: true },
            { name: 'source', type: 'text', admin: { description: 'File the excerpt comes from' } },
            { name: 'explanation', type: 'textarea' },
            { name: 'code', type: 'code', required: true },
            { name: 'note', type: 'textarea' },
          ],
        },
        { name: 'result', type: 'textarea', admin: { condition: (data) => !data?.layout?.length } },
        { name: 'relatedTitle', type: 'text' },
        {
          name: 'related',
          type: 'array',
          fields: [
            { name: 'slug', type: 'text', required: true },
            { name: 'title', type: 'text', required: true },
          ],
        },
      ] },
        { label: 'Extra pictures', description: 'Pictures that came with the website. Upload to replace one.', fields: [
        { name: 'cover', type: 'group', fields: assetFields },
        { name: 'thumbnail', type: 'group', fields: [...assetFields, { name: 'portraitUrl', type: 'text' }] },
        { name: 'screens', type: 'array', fields: assetFields },
        {
          name: 'sections',
          type: 'array',
          admin: { description: 'Short fallback text when a project has no chapters' },
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
          ],
        },
      ] },
      ],
    },
  ],
}
