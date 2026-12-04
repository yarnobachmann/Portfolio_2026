/** Address part for a channel page. Kept apart from the CMS code so browser components can use it. */
export const channelSlug = (channel: { name: string; slug?: string | null }) =>
  channel.slug || channel.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
