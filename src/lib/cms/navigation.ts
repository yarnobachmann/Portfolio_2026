import { getPayload } from '../payload'

export type CMSNavItem = { label: string; href: string }

const defaults: CMSNavItem[] = [
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Streaming', href: '/streaming' },
  { label: 'Contact', href: '/contact' },
]

export async function getNavigation(): Promise<CMSNavItem[]> {
  try {
    const payload = await getPayload()
    const result = await payload.findGlobal({ slug: 'navigation' })
    const items = (result as unknown as { items: CMSNavItem[] })?.items
    return items?.length ? items.map(item =>
      item.href === '/projects' && item.label.trim().toLowerCase() === 'work'
        ? { ...item, label: 'Projects' }
        : item,
    ) : defaults
  } catch {
    return defaults
  }
}
