export const dynamic = 'force-dynamic'

import PageBlocks from '@/components/PageBlocks'
import ContactPage from '@/components/ContactPage'
import { getSiteContent } from '@/lib/cms/site-content'
import { getSiteSettings } from '@/lib/cms/site-settings'

export default async function Contact() {
  const [settings, content] = await Promise.all([getSiteSettings(), getSiteContent()])
  return <><ContactPage settings={settings} content={content} /><PageBlocks global="site-settings" /></>
}
