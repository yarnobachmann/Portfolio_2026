/** The lists, pictures and settings each editor offers in its side panel. Safe to use in the browser. */
import { siteContentDefaults } from '../site-content-defaults'
import { area, choice, group, image, link, list, num, text, toggle, typed, video, type Specs } from './fields'
import { pageDefs, type Source } from './pages'

export type Panel = { source: Source; fields: Specs }

const label = (name: string) => name.replace(/([A-Z0-9]+)/g, ' $1').toLowerCase().replace(/^./, c => c.toUpperCase())
const heroImage: Specs = { heroImage: image('Banner picture') }

const home: Specs = {
  heroImage: image('Big photo'),
  heroCutout: image('Cut-out of you in front of the name'),
  heroShowParticles: toggle('Floating words and dust'),
  heroPrimaryHref: link('Link of the first button'),
  heroSecondaryHref: link('Link of the second button'),
  heroSidePanelEnabled: toggle('Show the availability note'),
  heroSidePanelEyebrow: text('Availability note: bold part'),
  heroSidePanelText: text('Availability note: text'),
  stats: list('Numbers', { value: num('Number', true), suffix: typed(text('After the number')), label: typed(text('What it counts', true)) }),
  servicesEyebrow: typed(text('Services: small title')),
  servicesTitle: typed(text('Services: title')),
  services: list('Services', { title: typed(text('Title', true)), description: typed(area('Description')), linkLabel: typed(text('Link text')), linkUrl: link('Link'), openInNewTab: toggle('Open in a new tab') }),
  nowEnabled: toggle('Show the "now" cards'),
  nowAvailabilityLabel: text('Now: availability'),
  nowLocationNote: text('Now: location'),
  nowBuildingTitle: text('Now: building'),
  nowBuildingStack: text('Now: building with'),
  nowShootingTitle: text('Now: shooting'),
  nowShootingNote: text('Now: shooting note'),
}

export const pagePanels: Record<string, Panel[]> = {
  streaming: [{ source: 'streaming', fields: { channels: list('Channels (add, remove or reorder)', {
    name: typed(text('Name', true)),
    description: typed(area('Short description')),
    language: typed(text('Language')),
    theme: choice('Colour', ['rose', 'violet']),
    logoUrl: image('Logo', 'logoFile', 'logoUrl'),
    imageUrl: image('Character picture', 'imageFile', 'imageUrl'),
    videoUrl: video('Card video', 'videoFile', 'videoUrl'),
    links: list('Links', { platform: typed(text('Platform', true)), handle: typed(text('Name there')), url: link('Link', true) }),
  }) } }],
  home: [{ source: 'homepage', fields: home }, { source: 'site-content', fields: { aboutPortrait: image('Portrait next to "About me"') } }],
  projects: [{ source: 'projects-settings', fields: { ...heroImage, statLabel: text('Label under the project count') } }],
  gallery: [{ source: 'gallery-settings', fields: { ...heroImage, statLabel: text('Label under the photo count') } }],
  contact: [{ source: 'site-settings', fields: { email: text('Email', true), location: text('Location'), education: text('Studying at'), github: link('GitHub'), instagram: link('Instagram'), linkedin: link('LinkedIn') } }],
  site: [
    { source: 'navigation', fields: { items: list('Menu links', { label: text('Name', true), href: link('Link', true) }) } },
    { source: 'site-content', fields: { navLogo: image('Logo in the menu'), footerTagline: text('Line in the footer') } },
    { source: 'site-settings', fields: { siteName: { kind: 'text', label: 'Your name', required: true }, siteTitle: { kind: 'text', label: 'Browser tab title', required: true }, siteDescription: { kind: 'area', label: 'Description for search engines', required: true }, copyright: text('Copyright line') } },
  ],
  texts: [{ source: 'site-content', fields: Object.fromEntries(Object.entries(siteContentDefaults).filter(([name]) => !['channelGamesTitle', 'channelTwitchNote'].includes(name)).map(([name, value]) => [name, value.length > 60 || value.includes('\n') ? area(label(name)) : text(label(name))])) }],
}

export const channelPanel: Panel[] = [{
  source: 'channel',
  fields: {
    language: text('Language'),
    theme: choice('Colour', ['rose', 'violet']),
    logoUrl: image('Logo', 'logoFile', 'logoUrl'),
    imageUrl: image('Character picture', 'imageFile', 'imageUrl'),
    videoUrl: video('Header video', 'videoFile', 'videoUrl'),
    videoVerticalUrl: video('Header video on phones', 'videoVerticalFile', 'videoVerticalUrl'),
    trailerUrl: video('Trailer', 'trailerFile', 'trailerUrl'),
    trailerPoster: image('Trailer still', 'trailerPosterFile', 'trailerPoster'),
    links: list('Links', { platform: typed(text('Platform', true)), handle: typed(text('Name there')), url: link('Link', true) }),
    highlights: list('Highlights', { title: typed(text('Title', true)), text: typed(area('Text')) }),
    shots: list('Pictures', { url: image('Picture', 'file', 'url'), caption: typed(text('Caption')), character: toggle('Cut-out character') }),
    clips: list('Clips', { url: video('Video', 'file', 'url'), poster: image('Still', 'posterFile', 'poster'), caption: typed(text('Caption')), vertical: toggle('Upright (phone) clip') }),
  },
}, {
  source: 'site-content',
  fields: Object.fromEntries((['channelBackLabel', 'channelTrailerTitle', 'channelStoryTitle', 'channelHighlightsTitle', 'channelShotsTitle', 'channelClipsTitle'] as const)
    .map(name => [name, typed(text(`Heading on both channels: ${siteContentDefaults[name]}`))])),
}]

export const projectPanel: Panel[] = [{
  source: 'channel',
  fields: {
    title: { kind: 'text', label: 'Project name', required: true },
    tag: choice('Kind', ['Development', 'Photography', 'Design']),
    year: text('Year', true),
    desc: { kind: 'area', label: 'Short text on the card', required: true },
    image: image('Card picture'),
    tech: list('Built with', { label: text('Name', true) }),
    featured: toggle('Show on the home page'),
    accent: toggle('Highlight in the accent colour'),
    order: num('Position (lower comes first)'),
    url: link('Live site'),
    github: link('Code'),
    focus: text('Focus'),
    tone: choice('Tone', ['ochre', 'rust', 'cyan']),
    hero: group('Banner', { url: image('Picture', 'upload', 'url'), alt: text('Description') }),
    screens: list('Extra pictures', { url: image('Picture', 'upload', 'url'), alt: text('Description') }),
    relatedTitle: text('Related projects: title'),
    related: list('Related projects', { slug: text('Web address of the project', true), title: text('Name', true) }),
  },
}]

/** Collections edited one item at a time. */
export const collections: Record<string, { title: string; view: string; name: string; drafts?: boolean; sort: string; fields: Specs }> = {
  gallery: {
    title: 'Photos', view: '/gallery', name: 'title', drafts: true, sort: 'order',
    fields: {
      title: { kind: 'text', label: 'Title', required: true },
      image: image('Picture (replaces the one below)'),
      filter: choice('Category', ['Landscape', 'Portrait', 'Urban', 'Nature', 'Architecture', 'Macro', 'Product & Still Life', 'Wildlife']),
      featured: toggle('Show on the home page'),
      order: num('Position (lower comes first)'),
      exif: group('Camera details', { camera: text('Camera'), focalLength: text('Focal length'), aperture: text('Aperture'), shutter: text('Shutter'), iso: text('ISO') }),
    },
  },
  certifications: {
    title: 'Certificates', view: '/', name: 'title', sort: 'order',
    fields: {
      title: { kind: 'text', label: 'Title', required: true },
      issuer: text('Given by', true),
      date: text('Date', true),
      code: text('Certificate number'),
      category: choice('Category', ['Security', 'Development', 'Marketing', 'Other']),
      file: image('Picture of the certificate'),
      verifyUrl: link('Verification link'),
      order: num('Position (lower comes first)'),
    },
  },
  experience: {
    title: 'Jobs and studies', view: '/', name: 'role', sort: 'order',
    fields: {
      role: { kind: 'text', label: 'Role or study', required: true },
      company: text('Company or school', true),
      period: text('Period', true),
      type: choice('Kind', ['work', 'education', 'freelance']),
      description: area('Description'),
      order: num('Position (lower comes first)'),
    },
  },
}

/** The small labels each page shows, offered in that page's own editor. */
const labelGroups: Record<string, RegExp> = {
  home: /^(now|heroName|navBrand|certificateViewLabel)/,
  projects: /^(project|projects)/,
  gallery: /^gallery/,
  contact: /^contact/,
  streaming: /^streaming/,
  site: /^(footer|nav|palette)/,
}
for (const [page, wanted] of Object.entries(labelGroups)) {
  // Texts that are already typed on the page keep that control.
  const onPage = new Set(pageDefs[page].sections.flatMap(section => ('fields' in section ? section.fields.map(field => field[1]) : [])))
  const taken = new Set((pagePanels[page] ?? []).flatMap(panel => Object.keys(panel.fields)))
  const names = Object.keys(siteContentDefaults).filter(name => wanted.test(name) && !onPage.has(name) && !taken.has(name))
  ;(pagePanels[page] ??= []).push({ source: 'site-content', fields: Object.fromEntries(names.map(name => [name, text(`Label: ${label(name)}`)])) })
}
