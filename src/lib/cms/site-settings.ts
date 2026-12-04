import { getPayload } from '../payload'

export type CMSSiteSettings = {
  siteName: string
  siteTitle: string
  siteDescription: string
  email: string
  location: string
  education: string
  github?: string
  instagram?: string
  linkedin?: string
  copyright: string
}

const defaults: CMSSiteSettings = {
  siteName: 'Yarno Bachmann',
  siteTitle: 'Yarno Bachmann | Photographer & Developer',
  siteDescription: 'Based in the Netherlands. Photographer and developer with a passion for clean design.',
  email: 'yarnobachmann@gmail.com',
  location: 'Emmen, Netherlands',
  education: 'NHL Stenden, Emmen',
  instagram: 'https://www.instagram.com/zephikyu/',
  linkedin: 'https://www.linkedin.com/in/yarnobachmann/',
  copyright: '© 2026 Yarno Bachmann',
}

export async function getSiteSettings(): Promise<CMSSiteSettings> {
  try {
    const payload = await getPayload()
    const result = await payload.findGlobal({ slug: 'site-settings' })
    const saved = result as unknown as CMSSiteSettings
    // Empty fields in the admin fall back to the defaults above.
    return { ...defaults, ...Object.fromEntries(Object.entries(saved ?? {}).filter(([, value]) => value)) } as CMSSiteSettings
  } catch {
    return defaults
  }
}
