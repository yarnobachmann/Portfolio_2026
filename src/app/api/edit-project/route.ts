import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { getPayload } from '@/lib/payload'

/** Opens the editor for the project with this web address. */
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get('slug') ?? ''
  const payload = await getPayload()
  const { user } = await payload.auth({ headers: await headers() })
  let path = '/admin/collections/projects'
  if (user) {
    const found = await payload.find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
    if (found.docs[0]) path += `/${found.docs[0].id}`
  }
  // A relative Location keeps the visitor on the same host, also behind a proxy.
  return new NextResponse(null, { status: 307, headers: { Location: path } })
}
