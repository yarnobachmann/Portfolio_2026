'use client'

import { useLivePreview } from '@payloadcms/live-preview-react'
import HomePage from './HomePage'
import type { CMSSiteContent } from '@/lib/cms/site-content'
import type { CMSHomepage } from '@/lib/cms/homepage'
import type { CMSProject } from '@/lib/cms/projects'
import type { CMSPhoto } from '@/lib/cms/gallery'
import type { CMSExperience } from '@/lib/cms/experience'
import type { CMSCertification } from '@/lib/cms/certifications'

import type { CMSStreaming } from '@/lib/cms/streaming'

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

export default function HomePageWrapper({
  initialData,
  featuredProjects,
  featuredPhotos,
  experience,
  certifications,
  content,
  streaming,
}: {
  content: CMSSiteContent
  streaming: CMSStreaming
  initialData: CMSHomepage
  featuredProjects: CMSProject[]
  featuredPhotos: CMSPhoto[]
  experience?: CMSExperience[]
  certifications?: CMSCertification[]
}) {
  // The home page also follows what you type in the admin, before saving.
  const { data } = useLivePreview<CMSHomepage>({ initialData, serverURL: SERVER_URL, depth: 1 })

  return (
    <HomePage
      homepage={data}
      content={content}
      streaming={streaming}
      featuredProjects={featuredProjects}
      featuredPhotos={featuredPhotos}
      experience={experience}
      certifications={certifications}
    />
  )
}
