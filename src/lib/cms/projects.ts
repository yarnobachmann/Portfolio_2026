import type { PageBlock } from '../blocks'
import { getPayload } from '../payload'
import { projectStories } from '../project-stories'
import { projectCaseStudies } from '../project-case-studies'
import { projectExamples } from '../project-examples'
import { extraChapters } from '../project-extra-chapters'
import { modProjects } from '../project-mods'
import { orbitalProject } from '../project-orbital'
import { getSiteContent } from './site-content'
import { fromDoc, type ProjectDoc } from './project-mapping'

export type ProjectImage = { url: string; alt?: string; width?: number; height?: number }

export type ProjectChapter = {
  title: string
  text: string
  paragraphs?: string[]
  visuals: ProjectImage[]
  steps?: string[]
  video?: { src: string; poster: string; caption: string; sound?: boolean }
}

export type ProjectExample = {
  title: string
  language: string
  source?: string
  explanation?: string
  code: string
  note?: string
}

export type ProjectStudy = {
  headline: string
  intro?: string
  focus: string
  tone: 'ochre' | 'rust' | 'cyan'
  hero?: ProjectImage
  chapters: ProjectChapter[]
  result?: string
  related?: { title: string; projects: { slug: string; title: string }[] }
}

export type CMSProject = {
  id: string | number
  title: string
  slug: string
  tag: string
  year: string
  desc: string
  tech: { label: string }[]
  accent?: boolean
  featured?: boolean
  url?: string
  github?: string
  image?: ProjectImage | number | null
  thumbnail?: ProjectImage & { portraitUrl?: string }
  screens?: ProjectImage[]
  sections?: { title: string; text: string }[]
  study?: ProjectStudy
  examples?: ProjectExample[]
  blocks?: PageBlock[]
}

function withExtraChapters(slug: string): ProjectStudy | undefined {
  const study = projectCaseStudies[slug]
  const extra = (extraChapters[slug] ?? []).map(chapter => ({ ...chapter, visuals: chapter.visuals ?? [] }))
  return study && { ...study, chapters: [...study.chapters, ...extra] }
}

/** Content shipped with the repository. Used until the database import has run, or when it is offline. */
export const repositoryProjects: CMSProject[] = [
  ...projectStories.map(project => ({
    ...project,
    study: withExtraChapters(project.slug),
    examples: projectExamples[project.slug],
  })),
]
// Listed next to the other Minecraft work.
repositoryProjects.splice(repositoryProjects.findIndex(project => project.slug === 'the-wall') + 1, 0, orbitalProject, ...modProjects)

export async function getProjects(): Promise<CMSProject[]> {
  try {
    const payload = await getPayload()
    const [result, content] = await Promise.all([
      payload.find({
        collection: 'projects',
        where: { _status: { equals: 'published' } },
        sort: ['order', '-year'],
        depth: 1,
        limit: 200,
      }),
      getSiteContent(),
    ])
    const entries = (result.docs as unknown as ProjectDoc[]).map(fromDoc)
    if (content.contentImportedAt) return entries
    const covered = new Set(entries.map(project => project.slug))
    return [...entries, ...repositoryProjects.filter(project => !covered.has(project.slug))]
  } catch {
    return repositoryProjects
  }
}

export async function getFeaturedProjects(): Promise<CMSProject[]> {
  const projects = await getProjects()
  return projects.filter(project => project.featured).slice(0, 3)
}

export async function getProjectBySlug(slug: string): Promise<CMSProject | null> {
  // getProjects only returns published entries, so drafts can never be reached by their address.
  return (await getProjects()).find(project => project.slug === slug) ?? null
}
