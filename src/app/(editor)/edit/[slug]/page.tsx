/* eslint-disable @typescript-eslint/no-explicit-any */
import { readValues } from '@/lib/editor/fields'
import { projectPanel } from '@/lib/editor/panels'
import { notFound } from 'next/navigation'
import Editor from '@/components/editor/Editor'
import { toEditorBlock } from '@/lib/editor/convert'
import { liveProject } from '@/lib/editor/live'
import { requireOwner } from '@/lib/editor/owner'

export const dynamic = 'force-dynamic'

export default async function EditProject({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { payload, user } = await requireOwner(`/edit/${slug}`)
  // The newest version, also when it is still a draft.
  const found = await payload.find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1, depth: 1, draft: true, user, overrideAccess: false })
  const doc = found.docs[0] as any
  if (!doc) notFound()
  const initial = {
    root: { props: { ...readValues(projectPanel[0].fields, doc), headline: doc.headline ?? '', intro: doc.intro ?? '', projectTitle: doc.title } },
    content: (doc.layout ?? []).map(toEditorBlock),
  }
  const live = await liveProject(slug)
  return (
    <Editor live={live && JSON.parse(JSON.stringify(live))} title={doc.title} saveUrl={`/api/editor/${doc.id}`} viewUrl={`/projects/${doc.slug}`} formUrl={`/api/edit-project?slug=${encodeURIComponent(doc.slug)}`}
      panels={projectPanel} drafts draft={doc._status === 'draft'} initial={JSON.parse(JSON.stringify(initial))} />
  )
}
