'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Specs, Spec } from '@/lib/editor/fields'
import { useContext } from 'react'
import { PickContext } from './pick'
import { channelSlug } from '@/lib/channel-slug'
import { CopyProvider } from '../CopyProvider'
import ChannelPage from '../ChannelPage'
import ContactPage from '../ContactPage'
import { Footer } from '../Footer'
import GalleryPage from '../GalleryPage'
import HomePage from '../HomePage'
import { Nav } from '../Nav'
import PageHeader from '../PageHeader'
import ProjectDetail from '../ProjectDetail'
import ProjectsPage from '../ProjectsPage'
import StreamingSection from '../StreamingSection'
import WallBanner from '../WallBanner'
import homeStyles from '../Home.module.css'

/** What the site pages need, loaded on the server. `kind` picks the page. */
export type Live = { kind: string; [key: string]: any }

const address = (value: any): string => value?.upload?.url || value?.url || ''

/** A value from the side panel, in the form the site's components read it. */
function shown(spec: Spec, value: any): any {
  if (spec.kind === 'image' || spec.kind === 'video') return address(value)
  if (spec.kind === 'group') return Object.fromEntries(Object.entries(spec.items).map(([name, item]) => [name, shown(item, value?.[name])]))
  if (spec.kind === 'list') return (value ?? []).map((row: any) => Object.fromEntries(Object.entries(spec.items).map(([name, item]) => [name, shown(item, row[name])])))
  return value
}

/** The stored data of one source with everything the editor currently holds laid over it. */
function overlay(base: any, source: string, specs: Specs, props: Record<string, any>) {
  const result = { ...base }
  const prefix = `${source}__`
  for (const [key, value] of Object.entries(props)) {
    if (!key.startsWith(prefix)) continue
    const name = key.slice(prefix.length)
    const spec = specs[key]
    result[name] = spec ? shown(spec, value) : value
  }
  return result
}

/** The real page, as visitors see it, with typing places where the editor holds the text. */
export default function LivePage({ live, specs, props, children }: { live: Live; specs: Specs; props: Record<string, any>; children?: React.ReactNode }) {
  const pick = useContext(PickContext)
  const slot = <div className={`${homeStyles.wrap} ${homeStyles.section}`}>{children}</div>
  const over = (base: any, source: string) => overlay(base, source, specs, props)

  const content = over(live.content, 'site-content')
  if ('aboutPortrait' in content) content.portraitUrl = content.aboutPortrait || live.content?.portraitUrl
  if ('navLogo' in content) content.logoUrl = content.navLogo || null

  const page = () => {
    switch (live.kind) {
      case 'home': {
        const homepage = over(live.homepage, 'homepage')
        for (const name of ['heroImage', 'heroCutout']) {
          if (typeof homepage[name] === 'string') homepage[name] = homepage[name] ? { url: homepage[name] } : null
        }
        return <HomePage {...(live.rest as any)} homepage={homepage} content={content} slot={slot} />
      }
      case 'channel': {
        const channel = over(live.channel, 'channel')
        // A logo takes the name's place, and then the name is only its description.
        if (channel.logoUrl) channel.name = live.channel.name
        return <ChannelPage channel={channel} slot={slot} />
      }
      case 'streaming': {
        const data = over(live.streaming, 'streaming')
        data.channels = (data.channels ?? []).map((row: any, index: number) => {
          const rows = props.streaming__channels ?? []
          const base = live.streaming.channels.find((channel: any) => channel.id === rows[index]?._id) ?? {}
          const channel = { ...base, ...row, slug: base.slug || (base.name ? channelSlug(base) : 'new') }
          for (const name of ['logoUrl', 'imageUrl', 'videoUrl']) channel[name] ||= base[name]
          // A logo takes the name's place, and then the name is only its description.
          if (channel.logoUrl) channel.name = base.name ?? ''
          return channel
        })
        return (
          <main style={{ paddingBottom: '6rem', minHeight: '100vh' }}>
            <PageHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} count={data.channels.length} countLabel={content.streamingCountLabel}
              backdrop={<WallBanner images={live.images} />} edit="streaming__channels" />
            <StreamingSection data={data} showHeading={false} />
            {slot}
          </main>
        )
      }
      case 'projects':
      case 'gallery': {
        const source = `${live.kind}-settings`
        const settings = over(live.settings, source)
        if (typeof settings.heroImage !== 'string' || !settings.heroImage) settings.heroImage = live.settings.heroImage
        return (
          <>
            {live.kind === 'projects' ? <ProjectsPage projects={live.projects} settings={settings} /> : <GalleryPage photos={live.photos} settings={settings} />}
            {slot}
          </>
        )
      }
      case 'contact':
        return <><ContactPage settings={over(live.settings, 'site-settings')} content={content} />{slot}</>
      case 'site': {
        const settings = over(live.settings, 'site-settings')
        const items = over({ items: live.items }, 'navigation').items
        return (
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '8rem' }}>
            <Nav items={items} logo={content.logoUrl} />
            <Footer settings={settings} navItems={items} tagline={content.footerTagline} channels={live.channels} />
          </div>
        )
      }
      case 'project': {
        const study = live.project.study ?? {}
        const project = {
          ...live.project,
          title: props.title, desc: props.desc, year: props.year, url: props.url, github: props.github,
          tech: props.tech,
          study: { ...study, headline: props.headline, intro: props.intro },
        }
        return <ProjectDetail project={project} next={live.next} covers={live.covers} slot={children} />
      }
      default:
        return null
    }
  }

  return (
    // A click on something marked opens its settings; links and buttons must not leave or submit while editing.
    <div onClickCapture={event => {
      const target = event.target as HTMLElement
      if (target.closest('a, button[type="submit"]')) event.preventDefault()
      // Texts you can type in keep the click for themselves.
      if (target.closest('[contenteditable], [data-puck-component], [data-puck-dropzone]')) return
      const marked = target.closest<HTMLElement>('[data-edit]')
      if (!marked) return
      event.preventDefault()
      event.stopPropagation()
      pick(marked.dataset.edit!)
    }}
      onSubmitCapture={event => event.preventDefault()}>
      <style>{'[data-edit]{cursor:pointer}[data-edit]:hover{outline:2px dashed var(--accent);outline-offset:-2px}'}</style>
      <CopyProvider value={content}>{page()}</CopyProvider>
    </div>
  )
}
