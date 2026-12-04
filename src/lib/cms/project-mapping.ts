import { toPageBlocks } from '../blocks'
import type { CMSProject, ProjectImage } from './projects'

type Upload = { url?: string | null; width?: number | null; height?: number | null } | number | null
type Asset = { upload?: Upload; url?: string | null; alt?: string | null; width?: number | null; height?: number | null }

export type ProjectDoc = Omit<CMSProject, 'study' | 'thumbnail' | 'screens'> & {
  headline?: string | null
  focus?: string | null
  tone?: 'ochre' | 'rust' | 'cyan' | null
  intro?: string | null
  hero?: Asset
  cover?: Asset
  thumbnail?: Asset & { portraitUrl?: string | null }
  screens?: Asset[] | null
  chapters?: {
    title: string
    text: string
    paragraphs?: { text: string }[] | null
    steps?: { label: string }[] | null
    visuals?: Asset[] | null
    video?: { file?: Upload; posterFile?: Upload; sound?: boolean | null; src?: string | null; poster?: string | null; caption?: string | null }
  }[] | null
  result?: string | null
  layout?: unknown[] | null
  relatedTitle?: string | null
  related?: { slug: string; title: string }[] | null
}

const uploaded = (file?: Upload) => (file && typeof file === 'object' && file.url ? file : undefined)

/** An uploaded file wins over the typed path. */
const image = (asset?: Asset | null): ProjectImage | undefined => {
  const file = uploaded(asset?.upload)
  const url = file?.url ?? asset?.url
  return url
    ? { url, alt: asset?.alt ?? undefined, width: (file ?? asset)?.width ?? undefined, height: (file ?? asset)?.height ?? undefined }
    : undefined
}

const images = (assets?: Asset[] | null) => (assets ?? []).flatMap(asset => image(asset) ?? [])

function video(entry: NonNullable<ProjectDoc['chapters']>[number]['video']) {
  const src = uploaded(entry?.file)?.url ?? entry?.src
  if (!src) return undefined
  return { src, poster: uploaded(entry?.posterFile)?.url ?? entry?.poster ?? '', caption: entry?.caption ?? '', sound: Boolean(entry?.sound) }
}

export function fromDoc(doc: ProjectDoc): CMSProject {
  const upload = typeof doc.image === 'object' && doc.image?.url ? doc.image : undefined
  const thumbnail = image(doc.thumbnail)
  const chapters = (doc.chapters ?? []).map(chapter => ({
    title: chapter.title,
    text: chapter.text,
    paragraphs: chapter.paragraphs?.map(p => p.text),
    steps: chapter.steps?.length ? chapter.steps.map(s => s.label) : undefined,
    visuals: images(chapter.visuals),
    video: video(chapter.video),
  }))

  return {
    id: doc.id,
    title: doc.title,
    slug: doc.slug,
    tag: doc.tag,
    year: doc.year,
    desc: doc.desc,
    tech: doc.tech ?? [],
    accent: Boolean(doc.accent),
    featured: Boolean(doc.featured),
    url: doc.url || undefined,
    github: doc.github || undefined,
    image: upload ?? image(doc.cover) ?? null,
    // An uploaded image wins over the static thumbnail so replacing it in the admin works.
    thumbnail: upload || !thumbnail ? undefined : { ...thumbnail, portraitUrl: doc.thumbnail?.portraitUrl ?? undefined },
    screens: images(doc.screens),
    sections: doc.sections ?? [],
    examples: doc.examples?.length ? doc.examples : undefined,
    blocks: toPageBlocks(doc.layout),
    study: chapters.length || doc.layout?.length
      ? {
          headline: doc.headline ?? '',
          focus: doc.focus ?? doc.tag,
          tone: doc.tone ?? 'rust',
          intro: doc.intro ?? undefined,
          hero: image(doc.hero),
          chapters,
          result: doc.result ?? undefined,
          related: doc.related?.length
            ? { title: doc.relatedTitle || 'Related projects', projects: doc.related }
            : undefined,
        }
      : undefined,
  }
}
