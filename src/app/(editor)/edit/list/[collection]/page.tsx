import { notFound } from 'next/navigation'
import ListManager from '@/components/editor/ListManager'
import { requireOwner } from '@/lib/editor/owner'
import { collections } from '@/lib/editor/panels'

export const dynamic = 'force-dynamic'

export default async function EditList({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params
  const { payload, user } = await requireOwner(`/edit/list/${collection}`)
  const list = Object.hasOwn(collections, collection) ? collections[collection] : undefined
  if (!list) notFound()
  const found = await payload.find({ collection, limit: 1000, depth: 1, sort: list.sort, draft: Boolean(list.drafts), user, overrideAccess: false })
  return <ListManager slug={collection} title={list.title} view={list.view} name={list.name} drafts={list.drafts} fields={list.fields} docs={JSON.parse(JSON.stringify(found.docs))} />
}
