'use client'

import ProjectDetail, { type NextProject } from './ProjectDetail'
import type { CMSProject } from '@/lib/cms/projects'

export default function ProjectDetailWrapper({ project, next, covers }: { project: CMSProject; next?: NextProject; covers?: string[] }) {
  return <ProjectDetail project={project} next={next} covers={covers} />
}
