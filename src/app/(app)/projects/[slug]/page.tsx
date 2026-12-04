export const dynamic = 'force-dynamic'

import { getSiteContent } from '@/lib/cms/site-content'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import ProjectDetailWrapper from '@/components/ProjectDetailWrapper'
import { getProjectBySlug, getProjects } from '@/lib/cms/projects'

const findProject = cache(getProjectBySlug)

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await findProject(slug)
  return project ? { title: project.title + ' | ' + (await getSiteContent()).metaOwnerName, description: project.desc } : {}
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await findProject(slug)

  if (!project) {
    notFound()
  }

  const projects = await getProjects()
  const index = projects.findIndex(entry => entry.slug === slug)
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined
  const covers = projects.filter(entry => entry.slug !== slug)
    .map(entry => entry.thumbnail?.url ?? (typeof entry.image === 'object' ? entry.image?.url : undefined))
    .filter((url): url is string => Boolean(url))
  return <ProjectDetailWrapper covers={covers} project={project} next={next && { title: next.title, slug: next.slug }} />
}
