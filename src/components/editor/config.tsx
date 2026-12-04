'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Specs } from '@/lib/editor/fields'
import type { Panel } from '@/lib/editor/panels'
import LivePage, { type Live } from './LivePage'
import { PanelPreview, puckFields } from './panelFields'
import { fieldKey, type PageDef } from '@/lib/editor/pages'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Config } from '@puckeditor/core'
import { toPageBlocks } from '@/lib/blocks'
import { toStoredShape, type EditorBlock } from '@/lib/editor/convert'
import { Content } from '../Blocks'
import blockStyles from '../Blocks.module.css'
import { mediaField, picturesField } from './MediaFields'
import styles from './Editor.module.css'

const heading = { type: 'text' as const, label: 'Title', contentEditable: true, placeholder: 'Add a title (optional)' }
const body = { type: 'richtext' as const, label: 'Text', contentEditable: true, options: { codeBlock: false as const, horizontalRule: false as const, textAlign: false as const } }
const yesNo = (label: string) => ({ type: 'radio' as const, label, options: [{ label: 'No', value: false }, { label: 'Yes', value: true }] })
const line = (label: string) => ({ type: 'text' as const, label })
const area = (label: string) => ({ type: 'textarea' as const, label })

/** Draws a block with the same pieces the public page uses. */
function Preview({ type, props }: EditorBlock) {
  const block = toPageBlocks([toStoredShape({ type, props })])[0]
  const text = props.bodyLocked ? (props._body ? <RichText data={props._body} className={blockStyles.rich} /> : null)
    : (type === 'text' || type === 'columns') ? <div className={blockStyles.rich}>{props.body}</div> : undefined
  const empty = ['image', 'carousel', 'gallery', 'viewer'].includes(type) ? !block.pictures.length
    : type === 'video' || type === 'clips' ? !block.clips.length
    : type === 'code' ? !block.code
    : type === 'button' ? !(block.label && block.href) : false
  return (
    <section className={`${blockStyles.blocks} ${styles.block}`}>
      <h2>{props.heading}</h2>
      {empty ? <p className={styles.empty}>Empty {type} block. Click it and fill it in on the right.</p> : <Content block={block} text={text} />}
    </section>
  )
}

const component = (label: string, type: string, fields: Record<string, any>, defaults: Record<string, any> = {}) => ({
  label,
  fields: { heading, ...fields },
  defaultProps: { heading: '', ...defaults },
  render: (props: any) => <Preview type={type} props={props} />,
})

const textFields = { body }
/** Text this editor cannot keep intact is not offered for typing. */
const lockedNote = { type: 'custom' as const, render: () => <p>This text has formatting the page editor cannot keep. Change it in “Form view”.</p> }
const lockText = (data: any, { fields }: any) => (data.props.bodyLocked ? { ...fields, body: lockedNote } : fields)
const textDefaults = { body: '<p>Type your text here.</p>' }

export const blockLabels: Record<string, string> = {
  text: 'Text', image: 'One picture', carousel: 'Carousel', gallery: 'Picture grid', viewer: 'Big picture with thumbnails',
  video: 'Video', clips: 'Clip collection', columns: 'Text next to picture', code: 'Code example', button: 'Button',
}

const components: Config['components'] = {
    text: { ...component(blockLabels.text, 'text', textFields, textDefaults), resolveFields: lockText },
    image: component(blockLabels.image, 'image', { picture: mediaField('Picture', 'image') }, { picture: {} }),
    carousel: component(blockLabels.carousel, 'carousel', { pictures: picturesField('Slides') }, { pictures: [] }),
    gallery: component(blockLabels.gallery, 'gallery', { pictures: picturesField('Pictures') }, { pictures: [] }),
    viewer: component(blockLabels.viewer, 'viewer', { pictures: picturesField('Pictures') }, { pictures: [] }),
    video: component(blockLabels.video, 'video', {
      video: mediaField('Video', 'video'), still: mediaField('Still shown before it plays', 'image'), caption: line('Caption'), sound: yesNo('Has sound'),
    }, { video: {}, still: {}, caption: '', sound: false }),
    clips: component(blockLabels.clips, 'clips', {
      clips: {
        type: 'array' as const, label: 'Clips',
        getItemSummary: (item: any, index?: number) => item.caption || `Clip ${(index ?? 0) + 1}`,
        defaultItemProps: { video: {}, still: {}, caption: '', vertical: false },
        arrayFields: { video: mediaField('Video', 'video'), still: mediaField('Still', 'image'), caption: line('Caption'), vertical: yesNo('Upright (phone) clip') },
      },
    }, { clips: [] }),
    columns: { ...component(blockLabels.columns, 'columns', { body, picture: mediaField('Picture', 'image'), pictureLeft: yesNo('Picture on the left') }, { ...textDefaults, picture: {}, pictureLeft: false }), resolveFields: lockText },
    code: component(blockLabels.code, 'code', { language: line('Language'), source: line('File it comes from'), explanation: area('Explanation'), code: area('Code'), note: area('Note') }),
    button: component(blockLabels.button, 'button', { label: line('Button text'), href: line('Link') }, { label: 'Button', href: '/contact' }),
  }

const projectRoot: Config['root'] = {
  fields: {
    headline: { type: 'text', label: 'Headline', contentEditable: true, placeholder: 'Headline' },
    intro: { type: 'textarea', label: 'Introduction', contentEditable: true, placeholder: 'Introduction' },
  },
  render: ({ children, headline, intro, projectTitle }: any) => (
    <main className={styles.page}>
      <header className={styles.header}>
        <p>{projectTitle}</p>
        <h1>{headline}</h1>
        <div className={styles.intro}>{intro}</div>
      </header>
      {children}
    </main>
  ),
}

const panelSpecs = (panels: Panel[], key: (panel: Panel, name: string) => string): Specs =>
  Object.fromEntries(panels.flatMap(panel => Object.entries(panel.fields).map(([name, spec]) => [key(panel, name), spec])))

export function projectConfig(panels: Panel[], live?: Live): Config {
  const specs = panelSpecs(panels, (_, name) => name)
  const render = live ? ({ children, ...props }: any) => <LivePage live={live} specs={specs} props={props}>{children}</LivePage> : projectRoot!.render
  return { components, root: { render, fields: { ...projectRoot!.fields, ...puckFields(specs) } } as Config['root'] }
}

/** A page's own texts, laid out in reading order, with the blocks where visitors see them. */
export function pageConfig(page: PageDef, panels: Panel[], live?: Live): Config {
  const specs = panelSpecs(panels, (panel, name) => fieldKey(panel.source, name))
  const fields: Record<string, any> = {}
  for (const section of page.sections) {
    if (!('fields' in section)) continue
    for (const [source, name, style] of section.fields) {
      const label = name.replace(/([A-Z0-9])/g, ' $1').toLowerCase()
      fields[fieldKey(source, name)] = { type: style === 'body' ? 'textarea' : 'text', label: `${section.label}: ${label}`, contentEditable: true, placeholder: label }
    }
  }
  // A text that is typed on the page keeps that control.
  for (const [key, field] of Object.entries(puckFields(specs))) fields[key] ??= field
  return {
    components: page.blocks ? components : {},
    root: {
      fields,
      render: ({ children, ...props }: any) => live ? <LivePage live={live} specs={specs} props={props}>{children}</LivePage> : (
        <main className={styles.page}>
          {page.sections.map((section, index) => 'blocks' in section ? (
            <div key={index}>
              <p className={styles.note}>Your blocks appear here. Click or drag one from the left.</p>
              {children}
            </div>
          ) : 'auto' in section ? (
            <p key={index} className={styles.auto}><strong>{section.label}</strong> {section.auto}</p>
          ) : (
            <section key={index} className={styles.group}>
              <p className={styles.note}>{section.label}</p>
              {section.fields.map(([source, name, style]) => <div key={name} className={styles[style]}>{props[fieldKey(source, name)]}</div>)}
            </section>
          ))}
          {page.title !== 'All texts' && <PanelPreview specs={specs} values={props} />}
        </main>
      ),
    },
  }
}
