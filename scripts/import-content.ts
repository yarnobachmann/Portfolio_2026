/**
 * Copies the content that ships with the repository into the database.
 * Safe to run again: existing entries only get their empty fields filled, nothing is overwritten or deleted.
 * Run with: npm run content:import
 */
import { toBlocks } from '../src/lib/to-blocks'
import { getPayload } from 'payload'
import config from '../payload.config'
import { repositoryProjects as projectStories } from '../src/lib/cms/projects'
import { gallerySelects } from '../src/lib/gallery-selects'
import { FALLBACK_EXPERIENCE } from '../src/lib/cms/experience'
import { FALLBACK_CERTIFICATIONS } from '../src/lib/cms/certifications'
import { STREAMING_DEFAULTS } from '../src/lib/cms/streaming'
import { siteContentDefaults } from '../src/lib/site-content-defaults'

/* eslint-disable @typescript-eslint/no-explicit-any */
const isEmpty = (value: any): boolean =>
  value === null ||
  value === undefined ||
  value === '' ||
  (Array.isArray(value) && value.length === 0) ||
  (typeof value === 'object' && !Array.isArray(value) && Object.values(value).every(isEmpty))

function projectData(story: (typeof projectStories)[number], order: number) {
  const study = story.study
  const cover = typeof story.image === 'object' ? story.image : null
  return {
    title: story.title,
    slug: story.slug,
    tag: story.tag,
    year: story.year,
    desc: story.desc,
    tech: story.tech,
    accent: Boolean(story.accent),
    featured: Boolean(story.featured),
    url: story.url,
    github: story.github,
    order,
    cover: cover ?? undefined,
    thumbnail: story.thumbnail,
    screens: story.screens,
    sections: story.sections,
    headline: study?.headline,
    focus: study?.focus,
    tone: study?.tone,
    intro: study?.intro,
    hero: study?.hero,
    chapters: study?.chapters.map(chapter => ({
      title: chapter.title,
      text: chapter.text,
      paragraphs: chapter.paragraphs?.map(text => ({ text })),
      steps: chapter.steps?.map(label => ({ label })),
      visuals: chapter.visuals,
      video: chapter.video,
    })),
    examples: story.examples,
    result: study?.result,
    relatedTitle: study?.related?.title,
    related: study?.related?.projects,
    _status: 'published',
  }
}

async function run() {
  const payload = (await getPayload({ config })) as any
  const counts = { created: 0, filled: 0, unchanged: 0 }

  async function upsert(collection: string, where: any, data: Record<string, any>) {
    const found = await payload.find({ collection, where, limit: 1, depth: 0, draft: true })
    const existing = found.docs[0]
    if (!existing) {
      await payload.create({ collection, data })
      counts.created++
      return
    }
    const missing = Object.fromEntries(
      Object.entries(data).filter(([key, value]) => key !== '_status' && isEmpty(existing[key]) && !isEmpty(value)),
    )
    if (!Object.keys(missing).length) {
      counts.unchanged++
      return
    }
    // Keep a draft a draft.
    await payload.update({ collection, id: existing.id, data: missing, draft: existing._status === 'draft' })
    counts.filled++
  }

  for (const [index, story] of projectStories.entries()) {
    await upsert('projects', { slug: { equals: story.slug } }, projectData(story, index + 1))
  }

  for (const photo of gallerySelects) {
    if (!photo.image) continue
    await upsert('gallery', { 'asset.url': { equals: photo.image.url } }, {
      title: photo.title,
      filter: photo.filter,
      order: photo.order,
      featured: Boolean(photo.featured),
      asset: photo.image,
      palette: photo.palette?.map(hex => ({ hex })),
      exif: photo.exif,
      _status: 'published',
    })
  }

  for (const { id: _id, ...entry } of FALLBACK_EXPERIENCE) {
    await upsert('experience', { and: [{ role: { equals: entry.role } }, { company: { equals: entry.company } }] }, entry)
  }
  for (const { id: _id, ...entry } of FALLBACK_CERTIFICATIONS) {
    await upsert('certifications', { and: [{ title: { equals: entry.title } }, { date: { equals: entry.date } }] }, entry)
  }

  const navigation = await payload.findGlobal({ slug: 'navigation' })
  if (!navigation.items?.length) {
    await payload.updateGlobal({
      slug: 'navigation',
      data: { items: ['Home', 'Gallery', 'Projects', 'Streaming', 'Contact'].map(label => ({ label, href: label === 'Home' ? '/' : '/' + label.toLowerCase() })) },
    })
  }

  // Older story fields become blocks, built from what is in the database now. Pages that already have blocks are left alone.
  const all = await payload.find({ collection: 'projects', limit: 500, depth: 0, draft: true })
  let converted = 0
  for (const doc of all.docs) {
    if (doc.layout?.length || !doc.chapters?.length) continue
    const layout = toBlocks(doc, { source: siteContentDefaults.projectSourceTitle, result: siteContentDefaults.projectResultTitle })
    await payload.update({ collection: 'projects', id: doc.id, data: { layout, _status: doc._status }, draft: doc._status === 'draft' })
    converted++
  }
  console.log(`Projects turned into blocks: ${converted}.`)

  const streaming = await payload.findGlobal({ slug: 'streaming' })
  if (!streaming.channels?.length) await payload.updateGlobal({ slug: 'streaming', data: STREAMING_DEFAULTS })

  const content = await payload.findGlobal({ slug: 'site-content' })
  const copy = Object.fromEntries(Object.entries(siteContentDefaults).filter(([key]) => isEmpty(content[key])))
  await payload.updateGlobal({ slug: 'site-content', data: { ...copy, contentImportedAt: new Date().toISOString() } })

  console.log(`Import finished: ${counts.created} created, ${counts.filled} completed, ${counts.unchanged} unchanged.`)
  process.exit(0)
}

// Not top-level await: the script is compiled to CommonJS.
run().catch(error => {
  console.error(error)
  process.exit(1)
})
