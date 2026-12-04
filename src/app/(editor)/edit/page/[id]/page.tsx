/* eslint-disable @typescript-eslint/no-explicit-any */
import { readValue } from '@/lib/editor/fields'
import { pagePanels } from '@/lib/editor/panels'
import { notFound } from 'next/navigation'
import Editor from '@/components/editor/Editor'
import { channelSlug } from '@/lib/channel-slug'
import { getStreaming } from '@/lib/cms/streaming'
import { getSiteContent } from '@/lib/cms/site-content'
import { toEditorBlock } from '@/lib/editor/convert'
import { livePage } from '@/lib/editor/live'
import { requireOwner } from '@/lib/editor/owner'
import { fieldKey, pageDefs } from '@/lib/editor/pages'

export const dynamic = 'force-dynamic'

export default async function EditSitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { payload, user } = await requireOwner(`/edit/page/${id}`)
  const page = Object.hasOwn(pageDefs, id) ? pageDefs[id] : undefined
  if (!page) notFound()

  const panels = pagePanels[id] ?? []
  const sources = new Set([...(page.blocks ? [page.blocks] : []), ...panels.map(panel => panel.source), ...page.sections.flatMap(section => ('fields' in section ? section.fields.map(field => field[0]) : []))])
  const docs: Record<string, any> = {}
  for (const slug of sources) docs[slug] = await payload.findGlobal({ slug, depth: 1, user, overrideAccess: false })
  // Site texts fall back to what the site shows when nothing was typed yet.
  if (docs['site-content']) {
    const shown = await getSiteContent()
    const filled = Object.entries(docs['site-content']).filter(([, value]) => value !== null && value !== '')
    docs['site-content'] = { ...shown, ...Object.fromEntries(filled) }
  }

  const values: Record<string, any> = {}
  for (const section of page.sections) {
    if ('fields' in section) for (const [source, name] of section.fields) values[fieldKey(source, name)] = docs[source]?.[name] ?? ''
  }
  for (const { source, fields } of panels) for (const [name, spec] of Object.entries(fields)) values[fieldKey(source, name)] ??= readValue(spec, name, docs[source])
  const initial = { root: { props: values }, content: ((page.blocks && docs[page.blocks].layout) || []).map(toEditorBlock) }
  const live = await livePage(id)
  const links = id === 'streaming'
    ? (await getStreaming()).channels.map(channel => ({ label: `Edit ${channel.name}`, href: `/edit/channel/${channelSlug(channel)}` }))
    : undefined
  return <Editor live={live && JSON.parse(JSON.stringify(live))} links={links} title={page.title} page={page} panels={panels} saveUrl={`/api/editor/page/${id}`} viewUrl={page.view} formUrl={page.form} initial={JSON.parse(JSON.stringify(initial))} />
}
