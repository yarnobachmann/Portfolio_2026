/** Server only: everything a site page needs, so the editor can draw the real thing. */
import { channelSlug } from '../channel-slug'
import { getCertifications } from '../cms/certifications'
import { getExperience } from '../cms/experience'
import { getFeaturedPhotos, getGallery } from '../cms/gallery'
import { getGallerySettings } from '../cms/gallery-settings'
import { getHomepage } from '../cms/homepage'
import { getNavigation } from '../cms/navigation'
import { getFeaturedProjects, getProjectBySlug, getProjects } from '../cms/projects'
import { getProjectsSettings } from '../cms/projects-settings'
import { getSiteContent } from '../cms/site-content'
import { getSiteSettings } from '../cms/site-settings'
import { getStreaming } from '../cms/streaming'
import { safeUrl } from '../safe-url'

export async function livePage(id: string) {
  const content = await getSiteContent()
  switch (id) {
    case 'home': {
      const [homepage, featuredProjects, featuredPhotos, experience, certifications, streaming] = await Promise.all([
        getHomepage(), getFeaturedProjects(), getFeaturedPhotos(), getExperience(), getCertifications(), getStreaming(),
      ])
      return { kind: id, content, homepage, rest: { featuredProjects, featuredPhotos, experience, certifications, streaming } }
    }
    case 'streaming': {
      const streaming = await getStreaming()
      const images = streaming.channels.flatMap(channel => channel.shots ?? []).map(shot => safeUrl(shot.url)).filter(Boolean)
      return { kind: id, content, streaming, images }
    }
    case 'projects': return { kind: id, content, projects: await getProjects(), settings: await getProjectsSettings() }
    case 'gallery': return { kind: id, content, photos: await getGallery(), settings: await getGallerySettings() }
    case 'contact': return { kind: id, content, settings: await getSiteSettings() }
    case 'site': return { kind: id, content, settings: await getSiteSettings(), items: await getNavigation(), channels: (await getStreaming()).channels }
    default: return undefined
  }
}

export async function liveChannel(slug: string) {
  const channel = (await getStreaming()).channels.find(entry => channelSlug(entry) === slug)
  if (!channel) return undefined
  return { kind: 'channel', content: await getSiteContent(), channel }
}

/** Only published projects can be drawn this way; a draft gets the simple view. */
export async function liveProject(slug: string) {
  const project = await getProjectBySlug(slug)
  if (!project) return undefined
  const projects = await getProjects()
  const index = projects.findIndex(entry => entry.slug === slug)
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined
  const covers = projects.filter(entry => entry.slug !== slug)
    .map(entry => entry.thumbnail?.url ?? (typeof entry.image === 'object' ? entry.image?.url : undefined))
    .filter(Boolean)
  return { kind: 'project', content: await getSiteContent(), project, covers, next: next && { title: next.title, slug: next.slug } }
}
