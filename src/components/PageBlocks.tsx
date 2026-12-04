import Blocks from './Blocks'
import { toPageBlocks } from '@/lib/blocks'
import { getPayload } from '@/lib/payload'
import styles from './Home.module.css'

/** The extra sections added to a page in the page editor. */
export default async function PageBlocks({ global }: { global: 'streaming' | 'projects-settings' | 'gallery-settings' | 'site-settings' }) {
  let layout: unknown
  try {
    layout = ((await (await getPayload()).findGlobal({ slug: global, depth: 1 })) as { layout?: unknown }).layout
  } catch {
    return null
  }
  const blocks = toPageBlocks(layout)
  return blocks.length ? <div className={`${styles.wrap} ${styles.section}`}><Blocks blocks={blocks} /></div> : null
}
