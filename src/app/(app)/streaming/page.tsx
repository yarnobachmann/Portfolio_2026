export const dynamic = 'force-dynamic'

import PageBlocks from '@/components/PageBlocks'
import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import StreamingSection from '@/components/StreamingSection'
import WallBanner from '@/components/WallBanner'
import { safeUrl } from '@/lib/safe-url'
import { getStreaming } from '@/lib/cms/streaming'
import { getSiteContent } from '@/lib/cms/site-content'

export async function generateMetadata(): Promise<Metadata> {
  const copy = await getSiteContent()
  return { title: `${copy.metaStreamingTitle} | ${copy.metaOwnerName}` }
}

export default async function Streaming() {
  const data = await getStreaming()
  const images = data.channels.flatMap(channel => channel.shots ?? []).map(shot => safeUrl(shot.url)).filter((url): url is string => Boolean(url))
  return (
    <main style={{ paddingBottom: '6rem', minHeight: '100vh' }}>
      <PageHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} count={data.channels.length} countLabel={(await getSiteContent()).streamingCountLabel}
        backdrop={<WallBanner images={images} />} />
      <StreamingSection data={data} showHeading={false} />
      <PageBlocks global="streaming" />
    </main>
  )
}
