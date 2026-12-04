/* eslint-disable @typescript-eslint/no-explicit-any */
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from '../payload'

/** Sends visitors who are not signed in to the login page. */
export async function requireOwner(back: string) {
  const payload = await getPayload()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) redirect(`/admin/login?redirect=${encodeURIComponent(back)}`)
  return { payload: payload as any, user }
}
