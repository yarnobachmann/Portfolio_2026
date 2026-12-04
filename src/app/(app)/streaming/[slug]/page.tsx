export const dynamic = 'force-dynamic'

import { getSiteContent } from '@/lib/cms/site-content'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ChannelPage from '@/components/ChannelPage'
import { getStreaming } from '@/lib/cms/streaming'
import { channelSlug } from '@/lib/channel-slug'

type Props = { params: Promise<{ slug: string }> }

const find = async (slug: string) => (await getStreaming()).channels.find(channel => channelSlug(channel) === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const channel = await find((await params).slug)
  return channel ? { title: `${channel.name} | ${(await getSiteContent()).metaOwnerName}`, description: channel.description } : {}
}

export default async function Channel({ params }: Props) {
  const channel = await find((await params).slug)
  if (!channel) notFound()
  return <ChannelPage channel={channel} />
}
