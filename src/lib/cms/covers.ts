import { safeUrl } from '../safe-url'
import { getProjects } from './projects'

/** The covers of the published projects, for the moving picture wall. */
export async function getCovers(): Promise<string[]> {
  return (await getProjects())
    .map(entry => entry.thumbnail?.url ?? (typeof entry.image === 'object' ? entry.image?.url : undefined))
    .map(url => safeUrl(url))
    .filter(Boolean) as string[]
}
