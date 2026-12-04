/** Which texts each page offers for typing, and where they are stored. Safe to use in the browser. */
export type Source = 'homepage' | 'site-content' | 'streaming' | 'projects-settings' | 'gallery-settings' | 'site-settings' | 'navigation' | 'channel'
export type TextStyle = 'eyebrow' | 'title' | 'big' | 'body' | 'pill'
export type Section =
  | { label: string; fields: [Source, string, TextStyle][] }
  | { label: string; auto: string; href: string }
  | { blocks: true }
export type PageDef = { title: string; view: string; form: string; blocks: Source | null; sections: Section[] }

export const fieldKey = (source: Source, name: string) => `${source}__${name}`

const copy = (...names: [string, TextStyle][]): [Source, string, TextStyle][] => names.map(([name, style]) => ['site-content', name, style])
const hero = (source: Source): Section => ({ label: 'Top of the page', fields: [[source, 'heroEyebrow', 'eyebrow'], [source, 'heroTitle', 'big'], [source, 'heroSubtitle', 'body']] })

export const pageDefs: Record<string, PageDef> = {
  home: {
    title: 'Home page', view: '/', form: '/admin/globals/homepage', blocks: 'homepage',
    sections: [
      { label: 'Big photo', fields: [['homepage', 'heroEyebrow', 'eyebrow'], ['homepage', 'heroLine1', 'big'], ['homepage', 'heroLine2', 'big'], ['homepage', 'heroBody', 'body'], ['homepage', 'heroPrimaryLabel', 'pill'], ['homepage', 'heroSecondaryLabel', 'pill']] },
      { label: 'About me', fields: copy(['aboutEyebrow', 'eyebrow'], ['aboutStatement', 'title'], ['aboutHighlight', 'title'], ['aboutStatementEnd', 'title'], ['aboutFactsTitle', 'eyebrow'], ['aboutFact1', 'body'], ['aboutFact2', 'body'], ['aboutFact3', 'body']) },
      { label: 'Recent projects', fields: copy(['workEyebrow', 'eyebrow'], ['workTitle', 'title'], ['workLinkLabel', 'pill']) },
      { label: 'Featured projects', auto: 'Shows the projects you marked as featured.', href: '/studio#projects' },
      { label: 'Photos', fields: copy(['photoEyebrow', 'eyebrow'], ['photoTitle', 'title'], ['photoLinkLabel', 'pill']) },
      { label: 'Numbers, services and "now" cards', auto: 'Change these in the panel on the right (click an empty spot first).', href: '' },
      { label: 'Photos, jobs and certificates', auto: 'Add and change these from the dashboard.', href: '/studio' },
      { label: 'Headings further down', fields: copy(['journeyEyebrow', 'eyebrow'], ['journeyTitle', 'title'], ['certificationsEyebrow', 'eyebrow'], ['certificationsTitle', 'title']) },
      { blocks: true },
      { label: 'Closing invitation', fields: copy(['ctaEyebrow', 'eyebrow'], ['ctaTitle', 'title'], ['ctaBody', 'body'], ['ctaButtonLabel', 'pill']) },
    ],
  },
  streaming: {
    title: 'Streaming overview', view: '/streaming', form: '/admin/globals/streaming', blocks: 'streaming',
    sections: [
      { label: 'Top of the page', fields: [['streaming', 'eyebrow', 'eyebrow'], ['streaming', 'title', 'big'], ['streaming', 'intro', 'body']] },
      { label: 'Your channels', auto: 'Add, remove and reorder them in the panel on the right.', href: '' },
      { blocks: true },
    ],
  },
  projects: {
    title: 'Projects page', view: '/projects', form: '/admin/globals/projects-settings', blocks: 'projects-settings',
    sections: [
      hero('projects-settings'),
      { label: 'Project list', auto: 'All your published projects.', href: '/studio#projects' },
      { blocks: true },
      { label: 'Closing invitation', fields: [['projects-settings', 'ctaEyebrow', 'eyebrow'], ['projects-settings', 'ctaTitle', 'title'], ['projects-settings', 'ctaButtonLabel', 'pill']] },
    ],
  },
  gallery: {
    title: 'Gallery page', view: '/gallery', form: '/admin/globals/gallery-settings', blocks: 'gallery-settings',
    sections: [
      hero('gallery-settings'),
      { label: 'Photo wall', auto: 'All your published photos.', href: '/studio#photos' },
      { blocks: true },
    ],
  },
  contact: {
    title: 'Contact page', view: '/contact', form: '/admin/globals/site-settings', blocks: 'site-settings',
    sections: [
      { label: 'Top of the page', fields: copy(['contactEyebrow', 'eyebrow'], ['contactTitle', 'big'], ['contactIntro', 'body'], ['contactResponseNote', 'body']) },
      { label: 'Form texts', fields: copy(['contactStep1', 'title'], ['contactStep2', 'title'], ['contactStep3', 'title'], ['contactSendLabel', 'pill']) },
      { label: 'Email, socials and location', auto: 'Change these in the panel on the right.', href: '' },
      { blocks: true },
    ],
  },
  site: {
    title: 'Menu and footer', view: '/', form: '/admin/globals/navigation', blocks: null,
    sections: [{ label: 'Menu, footer and site name', auto: 'Change these in the panel on the right.', href: '' }],
  },
  texts: {
    title: 'All texts', view: '/', form: '/admin/globals/site-content', blocks: null,
    sections: [{ label: 'Every heading, button and label', auto: 'They are listed in the panel on the right.', href: '' }],
  },
}

export const channelDef = (slug: string, title: string): PageDef => ({
  title, view: `/streaming/${slug}`, form: '/admin/globals/streaming', blocks: 'channel',
  sections: [
    { label: 'Top of the page', fields: [['channel', 'name', 'big'], ['channel', 'description', 'body']] },
    { label: 'The story (leave an empty line between paragraphs)', fields: [['channel', 'story', 'body']] },
    { blocks: true },
  ],
})
