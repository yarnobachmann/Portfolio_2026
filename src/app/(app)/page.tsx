export const dynamic = 'force-dynamic'

import HomePageWrapper from '@/components/HomePageWrapper'
import { getHomepage } from '@/lib/cms/homepage'
import { getFeaturedProjects } from '@/lib/cms/projects'
import { getFeaturedPhotos } from '@/lib/cms/gallery'
import { getExperience } from '@/lib/cms/experience'
import { getCertifications } from '@/lib/cms/certifications'
import { getStreaming } from '@/lib/cms/streaming'
import { getSiteContent } from '@/lib/cms/site-content'

export default async function Home() {
  const [homepage, featuredProjects, featuredPhotos, experience, certifications, content, streaming] = await Promise.all([
    getHomepage(),
    getFeaturedProjects(),
    getFeaturedPhotos(),
    getExperience(),
    getCertifications(),
    getSiteContent(),
    getStreaming(),
  ])
  return (
    <HomePageWrapper
      initialData={homepage}
      content={content}
      streaming={streaming}
      featuredProjects={featuredProjects}
      featuredPhotos={featuredPhotos}
      experience={experience}
      certifications={certifications}
    />
  )
}
