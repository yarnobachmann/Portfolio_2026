/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { writeValue } from '@/lib/editor/fields'
import { projectPanel } from '@/lib/editor/panels'
import { cleanLayout, fail, guard, saveError } from '@/lib/editor/server'

/** Saves a project from the on-page editor. */
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const ok = await guard(req)
  if (ok instanceof Response) return ok
  const { payload, user, body } = ok
  const layout = cleanLayout(body.layout)
  if (typeof layout === 'string') return fail(layout, 400)
  const publish = body.publish === true
  const { id } = await params
  try {
    const data: Record<string, unknown> = { layout, _status: publish ? 'published' : 'draft' }
    for (const name of ['headline', 'intro']) if (typeof body.values?.[name] === 'string') data[name] = body.values[name]
    const current: any = await payload.findByID({ collection: 'projects', id, depth: 0, draft: true, user, overrideAccess: false })
    for (const [name, spec] of Object.entries(projectPanel[0].fields)) {
      if (Object.hasOwn(body.values ?? {}, name)) Object.assign(data, writeValue(spec, name, body.values[name], current))
    }
    await payload.update({ collection: 'projects', id, data, draft: !publish, user, overrideAccess: false })
  } catch (error) {
    return saveError(error)
  }
  return NextResponse.json({ ok: true })
}
