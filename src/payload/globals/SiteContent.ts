import type { Field, GlobalConfig } from 'payload'
import { isAdmin, publicRead } from '../access'
import { siteContentDefaults } from '../../lib/site-content-defaults'

const label = (name: string) => name.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase())

const copyFields = Object.entries(siteContentDefaults).map(([name, value]) => ({
  name,
  label: label(name),
  type: value.length > 60 || value.includes('\n') ? 'textarea' : 'text',
  defaultValue: value,
})) as Field[]

const groups: [string, string[]][] = [
  ['Home page', ['hero', 'about', 'work', 'photo', 'journey', 'certification', 'cta', 'now', 'certificate']],
  ['Menu and footer', ['nav', 'footer']],
  ['Contact page', ['contact']],
  ['Streaming pages', ['channel', 'streaming']],
  ['Projects', ['project']],
  ['Gallery', ['gallery']],
  ['Browser tabs and link previews', ['meta', 'share']],
  ['Page not found', ['notFound']],
  ['Command menu and terminal', ['palette', 'terminal']],
]
const groupOf = (name: string) => groups.find(([, prefixes]) => prefixes.some(prefix => name.startsWith(prefix)))?.[0] ?? 'Home page'

export const SiteContent: GlobalConfig = {
  slug: 'site-content',
  label: 'All texts',
  admin: {
    group: 'Pages', 
    },
  access: { read: publicRead, update: isAdmin },
  fields: [
    // Folded away per page so the screen stays readable. Collapsibles do not change the database.
    ...groups.map(([title, prefixes]) => ({
      type: 'collapsible' as const,
      label: title,
      admin: { initCollapsed: true },
      fields: copyFields.filter(field => groupOf((field as { name: string }).name) === title),
    })),
    {
      name: 'navLogo',
      label: 'Logo in the menu',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { description: 'Shown in white next to your name.' },
    },
    {
      name: 'aboutPortrait',
      label: 'About portrait',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { description: 'The photo of you next to the three things about me.' },
    },
    {
      name: 'contentImportedAt',
      type: 'text',
      admin: {
        hidden: true,
        position: 'sidebar',
        description: 'Set by the import script. When set, the database is the only source for projects and photos.',
      },
    },
  ],
}
