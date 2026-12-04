/* eslint-disable @typescript-eslint/no-explicit-any */
import { writeValue } from '@/lib/editor/fields'
import { channelPanel } from '@/lib/editor/panels'
import { NextResponse } from 'next/server'
import { channelSlug } from '@/lib/channel-slug'
import { cleanLayout, fail, guard, saveError } from '@/lib/editor/server'

/** Saves one streaming channel; the other channels are written back exactly as they were. */
export async function PUT(req: Request, { params }: { params: Promise<{ row: string }> }) {
  const ok = await guard(req)
  if (ok instanceof Response) return ok
  const { payload, user, body } = ok
  const layout = cleanLayout(body.layout)
  if (typeof layout === 'string') return fail(layout, 400)
  const { row } = await params

  try {
    const streaming = await payload.findGlobal({ slug: 'streaming', depth: 0, user, overrideAccess: false })
    const current = streaming.channels?.find((channel: any) => channel.id === row)
    if (!current) return fail('Unknown channel', 404)
    const values: Record<string, unknown> = {}
    for (const name of ['name', 'description', 'story']) {
      const value = body.values?.[`channel__${name}`]
      if (typeof value === 'string' && value.length <= 5000 && (name !== 'name' || value.trim())) values[name] = value
    }
    for (const [name, spec] of Object.entries(channelPanel[0].fields)) {
      if (Object.hasOwn(body.values ?? {}, `channel__${name}`)) Object.assign(values, writeValue(spec, name, body.values[`channel__${name}`], current))
    }
    const channels = streaming.channels.map((channel: any) => (channel.id === row
      // The address is fixed before a rename, so links to the page keep working.
      ? { ...channel, slug: channel.slug || channelSlug(channel), ...values, layout }
      : channel))
    await payload.updateGlobal({ slug: 'streaming', data: { channels }, user, overrideAccess: false })

    const headings: Record<string, unknown> = {}
    for (const [name, spec] of Object.entries(channelPanel[1].fields)) {
      if (Object.hasOwn(body.values ?? {}, `site-content__${name}`)) Object.assign(headings, writeValue(spec, name, body.values[`site-content__${name}`], {}))
    }
    if (Object.keys(headings).length) await payload.updateGlobal({ slug: 'site-content', data: headings, user, overrideAccess: false })
  } catch (error) {
    return saveError(error)
  }
  return NextResponse.json({ ok: true })
}
