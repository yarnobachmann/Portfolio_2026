import type { CollectionConfig } from 'payload'
import { isAdmin, publicRead } from '../access'

export const Certifications: CollectionConfig = {
  slug: 'certifications',
  labels: { singular: 'Certificate', plural: 'Certificates' },
  admin: {
    group: 'My work', 
    useAsTitle: 'title',
    defaultColumns: ['title', 'issuer', 'category', 'date', 'order'],
  },
  access: {
    read: publicRead,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'issuer', type: 'text', required: true },
    { name: 'date', type: 'text', required: true, admin: { description: 'e.g. "Jan 2025"' } },
    { name: 'code', type: 'text', admin: { description: 'Certificate ID or reference number' } },
    { name: 'file', type: 'upload', relationTo: 'media', filterOptions: { mimeType: { contains: 'image' } }, admin: { description: 'A picture of the certificate. Replaces the picture path below.' } },
    { name: 'fileUrl', type: 'text', admin: { hidden: true } },
    { name: 'previewUrl', type: 'text', admin: { description: 'Path of a certificate picture that ships with the site' } },
    { name: 'verifyUrl', type: 'text', admin: { description: 'Public verification link' } },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'Security',
      options: ['Security', 'Development', 'Marketing', 'Other'],
    },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
