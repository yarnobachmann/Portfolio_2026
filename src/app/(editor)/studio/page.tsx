/* eslint-disable @typescript-eslint/no-explicit-any, @next/next/no-img-element */
import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import WallBanner from '@/components/WallBanner'
import { AddPhotos, NewProject } from '@/components/studio/Actions'
import styles from '@/components/studio/Studio.module.css'
import { channelSlug } from '@/lib/channel-slug'
import { getCovers } from '@/lib/cms/covers'
import { requireOwner } from '@/lib/editor/owner'
import { pageDefs } from '@/lib/editor/pages'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Dashboard', robots: { index: false, follow: false } }

const nav = [['pages', 'Pages'], ['projects', 'Projects'], ['photos', 'Photos'], ['streaming', 'Streaming'], ['messages', 'Messages'], ['more', 'More']]
const more: [string, string, string][] = [
  ['Photos', 'Titles, categories, camera details', '/edit/list/gallery'],
  ['Certificates', 'Add, change or delete', '/edit/list/certifications'],
  ['Jobs and studies', 'The timeline', '/edit/list/experience'],
  ['Menu and footer', 'Links, logo, site name', '/edit/page/site'],
  ['All texts', 'Every heading, button and label', '/edit/page/texts'],
  ['Uploaded files', 'Pictures and videos', '/admin/collections/media'],
  ['Logins', 'Your account and password', '/admin/collections/users'],
]
const picture = (doc: any) => doc.image?.sizes?.thumbnail?.url ?? doc.image?.url ?? doc.thumbnail?.upload?.url ?? doc.thumbnail?.url ?? doc.cover?.upload?.url ?? doc.cover?.url ?? doc.hero?.url ?? doc.asset?.thumbnailUrl ?? doc.asset?.url

export default async function Studio() {
  const { payload, user } = await requireOwner('/studio')
  const own = { user, overrideAccess: false }
  const [projects, photos, messages, unread, streaming] = await Promise.all([
    payload.find({ collection: 'projects', limit: 200, depth: 1, draft: true, sort: 'order', ...own }),
    payload.find({ collection: 'gallery', limit: 12, depth: 1, draft: true, sort: '-createdAt', ...own }),
    payload.find({ collection: 'messages', limit: 5, depth: 0, sort: '-createdAt', ...own }),
    payload.count({ collection: 'messages', where: { status: { equals: 'new' } }, ...own }),
    payload.findGlobal({ slug: 'streaming', depth: 0, ...own }),
  ])
  const covers = await getCovers()
  const stats: [number, string, string][] = [
    [projects.totalDocs, 'Projects', '#projects'],
    [photos.totalDocs, 'Photos', '#photos'],
    [streaming.channels?.length ?? 0, 'Channels', '#streaming'],
    [unread.totalDocs, 'New messages', '#messages'],
  ]
  const filters: string[] = payload.collections.gallery.config.fields.flatMap(function options(field: any): string[] {
    if (field.name === 'filter') return field.options.map((option: any) => option.value ?? option)
    return (field.fields ?? field.tabs ?? []).flatMap(options)
  })

  return (
    <div className={styles.studio}>
      <aside className={styles.side}>
        <a className={styles.brand} href="/studio"><img src="/assets/logo-wolf.png" alt="" />My website</a>
        <nav>{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}{id === 'messages' && unread.totalDocs > 0 && <b>{unread.totalDocs}</b>}</a>)}</nav>
        <a className={styles.quiet} href="/" target="_blank" rel="noreferrer">View website</a>
        <a className={styles.quiet} href="/admin/logout">Sign out</a>
      </aside>

      <div className={styles.content}>
      <div className={styles.banner}>
        <PageHeader eyebrow="Dashboard" title="Welcome back" intro="Everything on your website, in one place." backdrop={<WallBanner images={covers} />} />
      </div>
      <main className={styles.main}>
        <div className={styles.stats}>
          {stats.map(([count, label, href]) => <a key={label} className={styles.stat} href={href}><strong>{count}</strong><span>{label}</span></a>)}
        </div>
        <section id="pages">
          <h2>Pages</h2>
          <p>Open a page and type directly on it.</p>
          <div className={styles.cards}>
            {Object.entries(pageDefs).filter(([, page]) => page.blocks).map(([id, page]) => (
              <a key={id} className={styles.card} href={`/edit/page/${id}`}><strong>{page.title}</strong><span>{page.view}</span></a>
            ))}
          </div>
        </section>

        <section id="projects">
          <div className={styles.head}><h2>Projects</h2><NewProject /></div>
          <div className={styles.tiles}>
            {projects.docs.map((project: any) => (
              <a key={project.id} className={styles.tile} href={project.slug ? `/edit/${project.slug}` : `/admin/collections/projects/${project.id}`}>
                {picture(project) ? <img src={picture(project)} alt="" loading="lazy" /> : <i />}
                <strong>{project.title}</strong>
                <span data-draft={project._status === 'draft' || undefined}>{project._status === 'draft' ? 'Draft' : 'Published'}{project.featured ? ' · Featured' : ''}</span>
              </a>
            ))}
          </div>
          <a className={styles.link} href="/admin/collections/projects">Reorder, rename or delete projects</a>
        </section>

        <section id="photos">
          <div className={styles.head}><h2>Photos</h2><AddPhotos filters={filters} /></div>
          <div className={styles.photos}>
            {photos.docs.map((photo: any) => (
              <a key={photo.id} href="/edit/list/gallery" title={photo.title}>
                {picture(photo) ? <img src={picture(photo)} alt={photo.title} loading="lazy" /> : <i />}
              </a>
            ))}
          </div>
          <a className={styles.link} href="/edit/list/gallery">Edit all {photos.totalDocs} photos</a>
        </section>

        <section id="streaming">
          <h2>Streaming</h2>
          <div className={styles.cards}>
            {(streaming.channels ?? []).map((channel: any) => (
              <a key={channel.id} className={styles.card} href={`/edit/channel/${channelSlug(channel)}`}><strong>{channel.name}</strong><span>Edit page</span></a>
            ))}
                      </div>
        </section>

        <section id="messages">
          <h2>Messages</h2>
          {messages.docs.length ? (
            <ul className={styles.list}>
              {messages.docs.map((message: any) => (
                <li key={message.id}><a href={`/admin/collections/messages/${message.id}`}>
                  <strong>{message.subject}</strong><span>{message.name}</span>
                  {message.status === 'new' && <b>New</b>}
                </a></li>
              ))}
            </ul>
          ) : <p>No messages yet.</p>}
          <a className={styles.link} href="/admin/collections/messages">All messages</a>
        </section>

        <section id="more">
          <h2>More</h2>
          <div className={styles.cards}>
            {more.map(([title, text, href]) => <a key={href} className={styles.card} href={href}><strong>{title}</strong><span>{text}</span></a>)}
          </div>
        </section>
      </main>
      </div>
    </div>
  )
}
