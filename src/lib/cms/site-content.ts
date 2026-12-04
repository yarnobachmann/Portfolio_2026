import { cache } from 'react'
import { getPayload } from '../payload'
import { siteContentDefaults, type SiteContentData } from '../site-content-defaults'

export type CMSSiteContent = SiteContentData & { contentImportedAt?: string | null; portraitUrl?: string | null; logoUrl?: string | null }

export const getSiteContent = cache(async (): Promise<CMSSiteContent> => {
  try {
    const payload = await getPayload()
    const data = (await payload.findGlobal({ slug: 'site-content' })) as unknown as Record<string, unknown>
    const filled = Object.fromEntries(Object.entries(data).filter(([, value]) => typeof value === 'string' && value))
    const portrait = data.aboutPortrait as { url?: string } | null | undefined
    const logo = data.navLogo as { url?: string } | null | undefined
    return { ...siteContentDefaults, ...filled, logoUrl: logo?.url ?? null, portraitUrl: portrait?.url ?? null }
  } catch {
    return siteContentDefaults
  }
})
