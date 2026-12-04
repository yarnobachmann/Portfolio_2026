/* eslint-disable @typescript-eslint/no-explicit-any */
import { readValue } from '@/lib/editor/fields'
import { channelPanel } from '@/lib/editor/panels'
import { notFound } from 'next/navigation'
import Editor from '@/components/editor/Editor'
import { getSiteContent } from '@/lib/cms/site-content'
import { channelSlug } from '@/lib/channel-slug'
import { toEditorBlock } from '@/lib/editor/convert'
import { liveChannel } from '@/lib/editor/live'
import { requireOwner } from '@/lib/editor/owner'
import { channelDef, fieldKey } from '@/lib/editor/pages'

export const dynamic = 'force-dynamic'

export default async function EditChannel({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { payload, user } = await requireOwner(`/edit/channel/${slug}`)
  const streaming = await payload.findGlobal({ slug: 'streaming', depth: 1, user, overrideAccess: false })
  const channel = streaming.channels?.find((entry: any) => channelSlug(entry) === slug)
  if (!channel) notFound()
  const page = channelDef(slug, channel.name)
  const values = Object.fromEntries(['name', 'description', 'story'].map(name => [fieldKey('channel', name), channel[name] ?? '']))
  for (const [name, spec] of Object.entries(channelPanel[0].fields)) values[fieldKey('channel', name)] = readValue(spec, name, channel)
  const copy = await getSiteContent()
  for (const [name, spec] of Object.entries(channelPanel[1].fields)) values[fieldKey('site-content', name)] = readValue(spec, name, copy)
  const initial = { root: { props: values }, content: (channel.layout ?? []).map(toEditorBlock) }
  const live = await liveChannel(slug)
  return <Editor live={live && JSON.parse(JSON.stringify(live))} title={channel.name} page={page} panels={channelPanel} saveUrl={`/api/editor/channel/${channel.id}`} viewUrl={page.view} formUrl={page.form} initial={JSON.parse(JSON.stringify(initial))} />
}
