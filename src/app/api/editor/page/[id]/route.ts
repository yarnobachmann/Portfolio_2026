/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { channelSlug } from '@/lib/channel-slug'
import { writeValue } from '@/lib/editor/fields'
import { fieldKey, pageDefs } from '@/lib/editor/pages'
import { pagePanels } from '@/lib/editor/panels'
import { cleanLayout, fail, guard, saveError } from '@/lib/editor/server'

/** Saves a page's texts, lists and blocks. Only the fields that page offers can be written. */
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const ok = await guard(req)
  if (ok instanceof Response) return ok
  const { payload, user, body } = ok
  const { id } = await params
  const page = Object.hasOwn(pageDefs, id) ? pageDefs[id] : undefined
  if (!page) return fail('Unknown page', 404)

  const updates: Record<string, Record<string, unknown>> = {}
  try {
    if (page.blocks) {
      const layout = cleanLayout(body.layout)
      if (typeof layout === 'string') return fail(layout, 400)
      updates[page.blocks] = { layout }
    }
    for (const section of page.sections) {
      if (!('fields' in section)) continue
      for (const [source, name] of section.fields) {
        const value = body.values?.[fieldKey(source, name)]
        if (typeof value === 'string' && value.length <= 5000) (updates[source] ??= {})[name] = value
      }
    }
    for (const { source, fields } of pagePanels[id] ?? []) {
      const changed = Object.entries(fields).filter(([name]) => Object.hasOwn(body.values ?? {}, fieldKey(source, name)))
      if (!changed.length) continue
      const current: any = await payload.findGlobal({ slug: source, depth: 0, user, overrideAccess: false })
      for (const [name, spec] of changed) Object.assign(updates[source] ??= {}, writeValue(spec, name, body.values[fieldKey(source, name)], current))
    }
    // A renamed channel keeps its address, so links to its page keep working.
    if (id === 'streaming' && updates.streaming?.channels) {
      const before: any = await payload.findGlobal({ slug: 'streaming', depth: 0, user, overrideAccess: false })
      updates.streaming.channels = (updates.streaming.channels as any[]).map(channel => {
        const old = before.channels?.find((entry: any) => entry.id === channel.id)
        return { ...channel, slug: old ? channelSlug(old) : channelSlug(channel) }
      })
    }
    for (const [slug, data] of Object.entries(updates)) await payload.updateGlobal({ slug, data, user, overrideAccess: false })
  } catch (error) {
    return saveError(error)
  }
  return NextResponse.json({ ok: true })
}
