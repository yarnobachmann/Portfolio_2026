/** Checks shared by every route that saves from the page editor or the dashboard. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { getPayload } from '../payload'
import { safeUrl } from '../safe-url'
import { blockTypes } from './convert'

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status })
const textNodes = ['root', 'paragraph', 'heading', 'quote', 'list', 'listitem', 'link', 'autolink', 'text', 'linebreak', 'upload', 'relationship', 'block', 'horizontalrule', 'table', 'tablerow', 'tablecell']

/** Only a signed-in owner, sending from this site, with a readable body gets through. */
export async function guard(req: Request) {
  // Payload's CSRF list does not cover our own routes, so the sender is checked here.
  const origin = req.headers.get('origin')
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host')
  const allowed = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, '')
  let sender: string | undefined
  try { sender = new URL(origin ?? '').host } catch {}
  if (!origin || (origin !== allowed && sender !== host)) return fail('Wrong origin', 403)
  const payload = await getPayload()
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return fail('Sign in again', 401)
  const raw = await req.text()
  if (raw.length > 2_000_000) return fail('Too large', 413)
  try {
    const body = JSON.parse(raw)
    if (body && typeof body === 'object') return { payload: payload as any, user, body: body as any }
  } catch {}
  return fail('Not readable', 400)
}

/** Stored text may only hold known parts and ordinary links. */
function safeText(node: any, depth = 0): boolean {
  if (!node || depth > 30 || !textNodes.includes(node.type)) return false
  if ((node.type === 'link' || node.type === 'autolink') && node.fields?.linkType !== 'internal' && !safeUrl(node.fields?.url)) return false
  return (node.children ?? []).every((child: any) => safeText(child, depth + 1))
}

/** Ids of list entries are made anew, so a duplicated block cannot clash with its original. */
const withoutIds = (rows: any) => (Array.isArray(rows) ? rows.map(({ id: _id, ...row }: any) => row) : rows)

/** The blocks ready to store, or a message saying what is wrong with them. */
export function cleanLayout(input: unknown): any[] | string {
  if (!Array.isArray(input) || input.length > 200) return 'Not readable'
  const ids = new Set<string>()
  const layout: any[] = []
  for (const block of input) {
    if (!(blockTypes as readonly string[]).includes(block?.blockType)) return 'Unknown block'
    if (block.body && !safeText(block.body.root)) return 'A text holds a link or part that is not allowed'
    const id = typeof block.id === 'string' && !ids.has(block.id) ? block.id : undefined
    if (id) ids.add(id)
    layout.push({ ...block, id, pictures: withoutIds(block.pictures), clips: withoutIds(block.clips) })
  }
  return layout
}

export const saveError = (error: unknown) => fail(error instanceof Error ? error.message : 'Saving failed', 400)
