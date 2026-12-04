/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { fail, guard, saveError } from '@/lib/editor/server'

/** A new project starts as a draft, so nothing shows on the site until it is published. */
export async function POST(req: Request) {
  const ok = await guard(req)
  if (ok instanceof Response) return ok
  const { payload, user, body } = ok
  const title = typeof body.title === 'string' ? body.title.trim().slice(0, 120) : ''
  const tag = ['Development', 'Photography', 'Design'].includes(body.tag) ? body.tag : 'Development'
  const base = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  if (!base) return fail('Give the project a name', 400)
  try {
    let slug = base
    for (let n = 2; (await payload.count({ collection: 'projects', where: { slug: { equals: slug } } })).totalDocs; n++) slug = `${base}-${n}`
    await payload.create({
      collection: 'projects',
      draft: true,
      data: { title, slug, tag, year: String(new Date().getFullYear()), desc: title, headline: title, _status: 'draft' } as any,
      user,
      overrideAccess: false,
    })
    return NextResponse.json({ slug })
  } catch (error) {
    return saveError(error)
  }
}
